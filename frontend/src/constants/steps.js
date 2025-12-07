import { 
  User, 
  Building2, 
  FileText, 
  Activity, 
  Wrench, 
  Users, 
  CheckCircle 
} from 'lucide-react';

export const STEPS = [
  { 
    id: 'injured', 
    title: 'Poszkodowany', 
    icon: User, 
    description: 'Dane osoby poszkodowanej' 
  },
  { 
    id: 'business', 
    title: 'Płatnik', 
    icon: Building2, 
    description: 'Dane płatnika składek' 
  },
  { 
    id: 'reporter', 
    title: 'Zgłaszający', 
    icon: FileText, 
    description: 'Kto zgłasza wypadek' 
  },
  { 
    id: 'details', 
    title: 'Wypadek', 
    icon: Activity, 
    description: 'Okoliczności i przyczyny' 
  },
  { 
    id: 'machine', 
    title: 'Maszyna', 
    icon: Wrench, 
    description: 'Użyte urządzenie' 
  },
  { 
    id: 'witnesses', 
    title: 'Świadkowie', 
    icon: Users, 
    description: 'Dane świadków' 
  },
  { 
    id: 'proceeding', 
    title: 'Postępowanie', 
    icon: FileText, 
    description: 'Informacje o postępowaniu' 
  },
  { 
    id: 'summary', 
    title: 'Podsumowanie', 
    icon: CheckCircle, 
    description: 'Weryfikacja i wysyłka' 
  },
];
