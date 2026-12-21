import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  query,
  where,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  writeBatch,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from '../firebase.js'

const list = (snapshot) => snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))

export function subscribeToVendorsByApproval(approved, onData, onError) {
  const q = query(collection(db, 'vendors'), where('approved', '==', approved))
  return onSnapshot(q, (s) => onData(list(s)), onError)
}

export function subscribeToVendors(onData, onError) {
  return subscribeToVendorsByApproval(true, onData, onError)
}

export function subscribeToVendor(vendorId, onData, onError) {
  return onSnapshot(
    doc(db, 'vendors', vendorId),
    (snap) => onData(snap.exists() ? { id: snap.id, ...snap.data() } : null),
    onError,
  )
}

export function subscribeToMenu(vendorId, onData, onError) {
  return onSnapshot(
    collection(db, 'vendors', vendorId, 'menu'),
    (s) => onData(s.docs.map((d) => ({ id: d.id, vendorId, ...d.data() }))),
    onError,
  )
}

export function subscribeToMyVendor(uid, onData, onError) {
  const q = query(collection(db, 'vendors'), where('ownerUid', '==', uid))
  return onSnapshot(q, (s) => onData(list(s)[0] ?? null), onError)
}

export function applyAsVendor(user, { name, location, openHours }) {
  return addDoc(collection(db, 'vendors'), {
    name,
    location,
    openHours,
    isOpen: false,
    approved: false,
    ownerUid: user.uid,
    createdAt: serverTimestamp(),
  })
}

export async function approveVendor(vendor) {
  const batch = writeBatch(db)
  batch.update(doc(db, 'vendors', vendor.id), { approved: true })
  batch.update(doc(db, 'users', vendor.ownerUid), { role: 'vendor' })
  await batch.commit()
}

export function setVendorOpen(vendorId, isOpen) {
  return updateDoc(doc(db, 'vendors', vendorId), { isOpen })
}

export async function addMenuItem(vendorId, item) {
  const ref = doc(collection(db, 'vendors', vendorId, 'menu'))
  await setDoc(ref, { ...item, photoUrl: item.photoUrl || null, available: true, popular: false })
}

export function setItemAvailable(vendorId, itemId, available) {
  return updateDoc(doc(db, 'vendors', vendorId, 'menu', itemId), { available })
}

export function deleteMenuItem(vendorId, itemId) {
  return deleteDoc(doc(db, 'vendors', vendorId, 'menu', itemId))
}

export async function seedDemoData(vendors) {
  const batch = writeBatch(db)
  for (const { menu, id, ...vendor } of vendors) {
    const ref = doc(db, 'vendors', id)
    const existing = await getDoc(ref)
    const ownerUid = existing.exists() ? existing.data().ownerUid ?? null : null
    batch.set(ref, { ...vendor, approved: true, ownerUid })
    for (const { id: itemId, ...item } of menu) {
      batch.set(doc(db, 'vendors', id, 'menu', itemId), item)
    }
  }
  await batch.commit()
}
