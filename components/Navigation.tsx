import Link from 'next/link';
import { Home, Users, Sword, Trophy } from 'lucide-react';

export default function Navigation() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-green-900 to-blue-900 border-t border-gray-700 z-50 md:relative md:bg-transparent md:border-none">
      <div className="flex justify-around p-4 md:justify-start md:gap-6 md:p-6">
        <Link href="/" className="flex flex-col items-center text-white hover:text-yellow-300 transition-colors">
          <Home className="h-6 w-6" />
          <span className="text-xs mt-1">Inicio</span>
        </Link>
        
        <Link href="/players" className="flex flex-col items-center text-white hover:text-yellow-300 transition-colors">
          <Users className="h-6 w-6" />
          <span className="text-xs mt-1">Jugadores</span>
        </Link>
        
        <Link href="/collection" className="flex flex-col items-center text-white hover:text-yellow-300 transition-colors">
          <Trophy className="h-6 w-6" />
          <span className="text-xs mt-1">Mi Colección</span>
        </Link>
        
        <Link href="/battle" className="flex flex-col items-center text-white hover:text-yellow-300 transition-colors">
          <Sword className="h-6 w-6" />
          <span className="text-xs mt-1">Batallas</span>
        </Link>
      </div>
    </nav>
  );
}