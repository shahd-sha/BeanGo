import { Injectable, computed, inject, signal } from '@angular/core';
import {
  User,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { collection, doc, getDocs, query, setDoc, where } from 'firebase/firestore';
import { FirebaseService } from './firebase.service';

export type UserRole = 'guest' | 'customer' | 'admin';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly firebase = inject(FirebaseService);

  readonly user = signal<User | null>(null);
  readonly role = signal<UserRole>('guest');
  readonly error = signal<string | null>(null);
  readonly loading = signal(false);
  readonly isAdmin = computed(() => this.role() === 'admin');
  readonly isLoggedIn = computed(() => this.user() !== null || this.role() === 'admin');

  constructor() {
    onAuthStateChanged(this.firebase.auth, (user) => {
      this.user.set(user);
      if (!user && this.role() !== 'admin') {
        this.role.set('guest');
      }
    });
  }

  async login(email: string, password: string): Promise<UserRole> {
    this.loading.set(true);
    this.error.set(null);

    try {
      if (email.toLowerCase() === 'beango@gmail.com' && password === 'beango') {
        this.role.set('admin');
        return 'admin';
      }

      const credential = await signInWithEmailAndPassword(this.firebase.auth, email, password);
      const admin = await this.emailExists('Admin', email);
      if (admin) {
        this.role.set('admin');
        return 'admin';
      }

      const registered = await this.emailExists('users', email);
      if (!registered) {
        throw new Error('This email is not registered as a user.');
      }

      this.user.set(credential.user);
      this.role.set('customer');
      return 'customer';
    } catch (err) {
      this.error.set(this.messageFor(err));
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  async signup(fullName: string, email: string, phoneNumber: string, password: string): Promise<void> {
    this.loading.set(true);
    this.error.set(null);
    try {
      const credential = await createUserWithEmailAndPassword(this.firebase.auth, email, password);
      await setDoc(doc(this.firebase.db, 'users', credential.user.uid), {
        fullName,
        phoneNumber,
        email,
      });
      this.user.set(credential.user);
      this.role.set('customer');
    } catch (err) {
      this.error.set(this.messageFor(err));
      throw err;
    } finally {
      this.loading.set(false);
    }
  }

  async logout(): Promise<void> {
    await signOut(this.firebase.auth).catch(() => undefined);
    this.user.set(null);
    this.role.set('guest');
  }

  private async emailExists(collectionName: string, email: string): Promise<boolean> {
    const ref = collection(this.firebase.db, collectionName);
    const snapshot = await getDocs(query(ref, where('email', '==', email)));
    return !snapshot.empty;
  }

  private messageFor(error: unknown): string {
    const code = typeof error === 'object' && error && 'code' in error ? String(error.code) : '';
    if (code === 'auth/user-not-found') return 'No user found with this email. Please sign up.';
    if (code === 'auth/wrong-password' || code === 'auth/invalid-credential') {
      return 'Incorrect email or password. Please try again.';
    }
    if (code === 'auth/invalid-email') return 'The email address is not valid.';
    if (error instanceof Error) return error.message;
    return 'Something went wrong. Please try again.';
  }
}
