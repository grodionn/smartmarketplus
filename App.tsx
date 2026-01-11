import { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { ProductGrid, type Pallet } from './components/ProductGrid';
import { AboutUs } from './components/AboutUs';
import { AboutPallets, type PalletInfo } from './components/AboutPallets';
import { Footer } from './components/Footer';
import { AdminLogin } from './components/AdminLogin';
import { AdminDashboard } from './components/AdminDashboard';

// Initial mock data
const initialPallets: Pallet[] = [
  {
    id: '1',
    title: 'Европаллет 1200x800',
    image:
      'https://images.unsplash.com/photo-1764046155497-ad7e50737ffa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBwYWxsZXRzJTIwaW5kdXN0cmlhbHxlbnwxfHx8fDE3NjgxMDU5OTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    dimensions: '1200x800 мм',
    basePrice: 5500,
    priceWithDocs: 6500,
  },
  {
    id: '2',
    title: 'Европаллет 1200x1000',
    image:
      'https://images.unsplash.com/photo-1759300635757-19ab99f4cfed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYWxsZXQlMjBzdGFjayUyMGluZHVzdHJpYWx8ZW58MXx8fHwxNzY4MTA1OTkyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    dimensions: '1200x1000 мм',
    basePrice: 6000,
    priceWithDocs: 7000,
  },
  {
    id: '3',
    title: 'Стандартная паллета 1000x1000',
    image:
      'https://images.unsplash.com/photo-1706027554829-50c444350e43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXJlaG91c2UlMjB3b29kJTIwbWFudWZhY3R1cmluZ3xlbnwxfHx8fDE3NjgxMDU5OTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    dimensions: '1000x1000 мм',
    basePrice: 4800,
    priceWithDocs: 5800,
  },
];

const initialPalletInfos: PalletInfo[] = [
  {
    id: '1',
    title: 'Европаллет (EUR-паллет)',
    description:
      'Стандартный европейский паллет, соответствующий нормам EPAL. Используется для международных перевозок и складского хранения. Обладает повышенной прочностью и долговечностью.',
    woodType: 'Сосна хвойных пород',
    loadCapacity: 'до 1500 кг',
  },
  {
    id: '2',
    title: 'Финская паллета',
    description:
      'Усиленная конструкция для тяжелых грузов. Часто используется в строительной и промышленной отраслях. Отличается увеличенной грузоподъемностью и износостойкостью.',
    woodType: 'Сосна, ель',
    loadCapacity: 'до 2000 кг',
  },
  {
    id: '3',
    title: 'Стандартная промышленная паллета',
    description:
      'Универсальная паллета для складских операций и логистики внутри страны. Экономичное решение для стандартных грузов средней тяжести.',
    woodType: 'Сосна',
    loadCapacity: 'до 1000 кг',
  },
  {
    id: '4',
    title: 'Одноразовая паллета',
    description:
      'Легкая паллета для одноразового использования при транспортировке. Оптимальное решение для экспорта товаров, где не требуется возврат тары.',
    woodType: 'Смешанная древесина',
    loadCapacity: 'до 800 кг',
  },
];

type View = 'home' | 'manage';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [currentSection, setCurrentSection] = useState('home');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pallets, setPallets] = useState<Pallet[]>(initialPallets);
  const [palletInfos, setPalletInfos] = useState<PalletInfo[]>(initialPalletInfos);

  // Check URL for /manage route
  useEffect(() => {
    const path = window.location.pathname;
    if (path === '/manage') {
      setCurrentView('manage');
    }
  }, []);

  // Update URL when view changes
  useEffect(() => {
    if (currentView === 'manage') {
      window.history.pushState({}, '', '/manage');
    } else {
      window.history.pushState({}, '', '/');
    }
  }, [currentView]);

  const handleLogin = (username: string, password: string) => {
    // Simple mock authentication
    if (username === 'admin' && password === 'admin123') {
      setIsAuthenticated(true);
    } else {
      alert('Неверное имя пользователя или пароль');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentView('home');
  };

  const handleNavigate = (section: string) => {
    setCurrentSection(section);
    // Smooth scroll to section
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Pallet CRUD operations
  const handleAddPallet = (pallet: Omit<Pallet, 'id'>) => {
    const newPallet = {
      ...pallet,
      id: Date.now().toString(),
    };
    setPallets([...pallets, newPallet]);
  };

  const handleEditPallet = (id: string, pallet: Omit<Pallet, 'id'>) => {
    setPallets(
      pallets.map((p) =>
        p.id === id
          ? {
              ...pallet,
              id,
            }
          : p
      )
    );
  };

  const handleDeletePallet = (id: string) => {
    if (confirm('Вы уверены, что хотите удалить этот продукт?')) {
      setPallets(pallets.filter((p) => p.id !== id));
    }
  };

  // PalletInfo CRUD operations
  const handleAddPalletInfo = (info: Omit<PalletInfo, 'id'>) => {
    const newInfo = {
      ...info,
      id: Date.now().toString(),
    };
    setPalletInfos([...palletInfos, newInfo]);
  };

  const handleEditPalletInfo = (id: string, info: Omit<PalletInfo, 'id'>) => {
    setPalletInfos(
      palletInfos.map((i) =>
        i.id === id
          ? {
              ...info,
              id,
            }
          : i
      )
    );
  };

  const handleDeletePalletInfo = (id: string) => {
    if (confirm('Вы уверены, что хотите удалить эту информацию?')) {
      setPalletInfos(palletInfos.filter((i) => i.id !== id));
    }
  };

  // Render Admin Panel
  if (currentView === 'manage') {
    if (!isAuthenticated) {
      return <AdminLogin onLogin={handleLogin} />;
    }

    return (
      <AdminDashboard
        pallets={pallets}
        palletInfos={palletInfos}
        onAddPallet={handleAddPallet}
        onEditPallet={handleEditPallet}
        onDeletePallet={handleDeletePallet}
        onAddPalletInfo={handleAddPalletInfo}
        onEditPalletInfo={handleEditPalletInfo}
        onDeletePalletInfo={handleDeletePalletInfo}
        onLogout={handleLogout}
      />
    );
  }

  // Render Public Website
  return (
    <div className="min-h-screen">
      <Navigation onNavigate={handleNavigate} currentSection={currentSection} />

      <main>
        <div id="home">
          <Hero />
        </div>

        <ProductGrid pallets={pallets} />

        <div id="about">
          <AboutUs />
        </div>

        <div id="about-pallets">
          <AboutPallets palletInfos={palletInfos} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
