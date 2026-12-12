// Firebase is loaded only when entering the planetarium.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged, setPersistence, browserLocalPersistence } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';
import { getDatabase, ref, onValue, runTransaction, push, set } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js';
const ns = window.B612;
const app = initializeApp({
    apiKey: 'AIzaSyAkXeOvrLz-5Uqpga9-dP65Ey3LAs2zNjA',
    authDomain: 'b612-9c8b8.firebaseapp.com',
    databaseURL: 'https://b612-9c8b8-default-rtdb.europe-west1.firebasedatabase.app',
    projectId: 'b612-9c8b8', storageBucket: 'b612-9c8b8.firebasestorage.app',
    messagingSenderId: '304622118074', appId: '1:304622118074:web:56e1429b038959da8e0e83'
});
const auth = getAuth(app), db = getDatabase(app), starsRef = ref(db, 'stars');
const roles = { principe: {email:'principe@b612.example',uid:'wkYf5Z1h1SMevOKTXytXim2hafs2'}, volpe: {email:'volpe@b612.example',uid:'hytmLRaQMScEI3O0UbVEYnz9P0j2'} };
const roleOf = uid => Object.keys(roles).find(role => roles[role].uid === uid);
const cacheKey = 'b612_cloud_cache_v1';
const readCache = () => { try { return JSON.parse(localStorage.getItem(cacheKey)); } catch { return null; } };
let stars = [], connected = false, synced = false, unsubscribe = null, activeUid = null, migration = null;
let change = () => {};
const ready = new Promise((resolve,reject) => { const off = onAuthStateChanged(auth, () => { off(); resolve(); }, reject); });
const emit = () => change({stars, connected, synced, role:roleOf(auth.currentUser?.uid)});
onValue(ref(db,'.info/connected'), snapshot => { connected = snapshot.val() === true; emit(); });
function stop() { unsubscribe?.(); unsubscribe = null; activeUid = null; synced = false; stars = []; emit(); }
onAuthStateChanged(auth, user => { if (activeUid && user?.uid !== activeUid) stop(); });
function normalize(star) {
    if (!star || !Number.isFinite(star.yaw) || !Number.isFinite(star.pitch) || star.yaw < -180 || star.yaw > 360 || Math.abs(star.pitch)>90 || typeof star.title !== 'string' || typeof star.desc !== 'string' || typeof star.rawDate !== 'string' || typeof star.dateLabel !== 'string') return null;
    return {yaw:((star.yaw+180)%360+360)%360-180,pitch:star.pitch,rawDate:star.rawDate,dateLabel:star.dateLabel,title:star.title,desc:star.desc};
}
async function legacyId(star) {
    const bytes = await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(star)));
    return 'legacy-'+Array.from(new Uint8Array(bytes), x=>x.toString(16).padStart(2,'0')).join('');
}
async function migrate(uid) {
    if (migration) return migration;
    migration = (async()=>{
        const defaults = ns.CONFIG.defaultStars;
        const legacy = Array.isArray(ns.state.customStars) ? ns.state.customStars : [];
        const items = [...defaults, ...legacy.filter(s=>!defaults.some(d=>d.id===s.id))];
        for (const raw of items) {
            if (auth.currentUser?.uid !== uid) throw new Error('auth changed');
            const star = normalize(raw); if (!star) continue;
            const isDefault = defaults.some(d=>d.id===raw.id);
            const id = isDefault ? raw.id : await legacyId(star);
            await runTransaction(ref(db,'stars/'+id), current => current === null ? {...star,authorUid: isDefault ? '' : uid} : undefined, {applyLocally:false});
        }
        // Clear legacy records only after every transaction is acknowledged.
        ns.state.customStars = [...defaults]; ns.saveState();
    })().finally(()=>{migration=null;});
    return migration;
}
export async function session() { await ready; return roleOf(auth.currentUser?.uid) || null; }
export async function login(role,password) {
    if (!roles[role]) throw new Error('role');
    await setPersistence(auth,browserLocalPersistence);
    const result = await signInWithEmailAndPassword(auth,roles[role].email,password);
    if (result.user.uid !== roles[role].uid) { await signOut(auth); throw new Error('unauthorized'); }
}
export async function logout() { await ready; await signOut(auth); stop(); localStorage.removeItem(cacheKey); }
export async function start(callback) {
    await ready;
    const uid = auth.currentUser?.uid;
    if (!roleOf(uid)) throw new Error('unauthorized');
    change = callback;
    if (activeUid === uid && unsubscribe) { emit(); return; }
    stop(); activeUid = uid;
    const cache = readCache();
    if (cache?.uid === uid && Array.isArray(cache.stars)) stars = cache.stars;
    emit();
    unsubscribe = onValue(starsRef, snapshot => {
        if (activeUid !== uid) return;
        stars = [];
        snapshot.forEach(child=>{const val=child.val(); if (val?.deleted === true) return; const star=normalize(val); if(star) stars.push({...star,id:child.key,authorUid:val.authorUid||''});});
        synced = true;
        try { localStorage.setItem(cacheKey,JSON.stringify({uid,stars})); } catch {}
        emit();
        // Retry migration after connectivity returns or next entry.
        if (connected && !migration && !migratedFor.has(uid)) attemptMigration(uid);
    }, () => { stop(); callback({stars:[],connected:false,synced:false,role:null,error:true}); });
}
const migratedFor = new Set();
function attemptMigration(uid) { migrate(uid).then(()=>migratedFor.add(uid)).catch(()=>{ /* local records are retained for retry */ }); }
onValue(ref(db,'.info/connected'), snapshot=>{if(snapshot.val()===true && activeUid && synced && !migratedFor.has(activeUid)) attemptMigration(activeUid);});
export async function addStar(raw) {
    const uid=auth.currentUser?.uid, star=normalize(raw);
    if (!roleOf(uid) || !connected || !synced || !star) throw new Error('not ready');
    const target=push(starsRef);
    const value={...star,authorUid:uid};
    await set(target,value);
    return {...value,id:target.key};
}
export function author(uid) { return roleOf(uid); }

// Conserva soltanto un marcatore, per impedire alla migrazione di ricreare la stella.
export async function deleteStar(id) {
    const uid = auth.currentUser?.uid;
    if (!roleOf(uid) || !connected || !synced || activeUid !== uid ||
        typeof id !== 'string' || !id || /[.#$\[\]\/\x00-\x1f\x7f]/.test(id)) {
        throw new Error('not ready');
    }
    if (!stars.some(star => star.id === id)) return;
    await set(ref(db, 'stars/' + id), { deleted: true });
}
