import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import { auth, db } from './firebase';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export type SubmissionType =
  | 'corporate_inquiry'
  | 'investor_request'
  | 'dairy_poultry_order'
  | 'healthcare_appointment';

export type SubmissionStatus = 'new' | 'in_review' | 'resolved';

export interface SubmissionPayload {
  submissionType: SubmissionType;
  subsidiary: string;
  contactName: string;
  contactEmail: string;
  contactPhone?: string;
  organization?: string;
  subjectOrItem: string;
  quantityOrDate?: string;
  message: string;
}

export interface SubmissionRecord extends SubmissionPayload {
  id: string;
  contactPhone: string;
  organization: string;
  quantityOrDate: string;
  status: SubmissionStatus;
  adminNotes: string;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

const SUBMISSIONS_COLLECTION = 'submissions';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeText(val: string | undefined, maxLen: number): string {
  return (val ?? '').trim().slice(0, maxLen);
}

export async function createSubmission(payload: SubmissionPayload): Promise<string> {
  const contactName = sanitizeText(payload.contactName, 120);
  const contactEmail = sanitizeText(payload.contactEmail, 160);
  const contactPhone = sanitizeText(payload.contactPhone, 30);
  const organization = sanitizeText(payload.organization, 160);
  const subsidiary = sanitizeText(payload.subsidiary, 120);
  const subjectOrItem = sanitizeText(payload.subjectOrItem, 200);
  const quantityOrDate = sanitizeText(payload.quantityOrDate, 120);
  const message = sanitizeText(payload.message, 2000);

  if (contactName.length < 2) {
    throw new Error('Please enter your full name (at least 2 characters).');
  }
  if (contactEmail.length < 5 || !EMAIL_REGEX.test(contactEmail)) {
    throw new Error('Please enter a valid email address.');
  }
  if (subsidiary.length < 2 || subjectOrItem.length < 2) {
    throw new Error('Please select a subsidiary and subject.');
  }
  if (message.length < 5) {
    throw new Error('Please enter inquiry details (at least 5 characters).');
  }

  const newDocRef = doc(collection(db, SUBMISSIONS_COLLECTION));
  try {
    await setDoc(newDocRef, {
      submissionType: payload.submissionType,
      subsidiary,
      contactName,
      contactEmail,
      contactPhone,
      organization,
      subjectOrItem,
      quantityOrDate,
      message,
      status: 'new',
      adminNotes: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return newDocRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `${SUBMISSIONS_COLLECTION}/${newDocRef.id}`);
  }
}

export async function listSubmissions(): Promise<SubmissionRecord[]> {
  try {
    const q = query(
      collection(db, SUBMISSIONS_COLLECTION),
      orderBy('createdAt', 'desc'),
      limit(50)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        submissionType: data.submissionType as SubmissionType,
        subsidiary: String(data.subsidiary ?? ''),
        contactName: String(data.contactName ?? ''),
        contactEmail: String(data.contactEmail ?? ''),
        contactPhone: String(data.contactPhone ?? ''),
        organization: String(data.organization ?? ''),
        subjectOrItem: String(data.subjectOrItem ?? ''),
        quantityOrDate: String(data.quantityOrDate ?? ''),
        message: String(data.message ?? ''),
        status: (data.status as SubmissionStatus) ?? 'new',
        adminNotes: String(data.adminNotes ?? ''),
        createdAt: (data.createdAt as Timestamp) ?? null,
        updatedAt: (data.updatedAt as Timestamp) ?? null,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, SUBMISSIONS_COLLECTION);
  }
}

export async function updateSubmissionStatus(
  id: string,
  status: SubmissionStatus,
  adminNotes: string
): Promise<void> {
  const safeNotes = sanitizeText(adminNotes, 1000);
  try {
    await updateDoc(doc(db, SUBMISSIONS_COLLECTION, id), {
      status,
      adminNotes: safeNotes,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `${SUBMISSIONS_COLLECTION}/${id}`);
  }
}

export async function deleteSubmission(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, SUBMISSIONS_COLLECTION, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${SUBMISSIONS_COLLECTION}/${id}`);
  }
}
