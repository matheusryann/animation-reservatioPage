import Airplane from '@/components/Airplane'

export default function Home() {
  return (
    <main className="loading-screen">
      <Airplane />
      <p className="loading-message">
        Buscando sua reserva...
      </p>
    </main>
  );
}