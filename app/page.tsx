import Airplane from '@/components/Airplane'

export default function Home() {
  return (
    <main className="loading-screen" role="status">
      <Airplane />
      <p className="loading-message">
        Buscando sua reserva...
      </p>
    </main>
  );
}