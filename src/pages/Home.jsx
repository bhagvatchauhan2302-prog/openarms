import { firebaseReady } from '../lib/firebase.js'

export default function Home() {
    return (
        <section>
            <h1 className="text-3xl font-bold">OpenArms</h1>
            <p className="mt-2 text-slate-700">
                Find short volunteering shifts that match your skills and the time you actually have free.
            </p>
            <p className="mt-4 text-sm text-slate-500">
                {firebaseReady ? 'Firebase is connected.' : 'Firebase is not connected yet (add your .env file).'}
            </p>
        </section>
    )
}