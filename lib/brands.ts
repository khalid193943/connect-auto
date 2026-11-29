export type BrandItem = {
  id: string
  name: string
  /** image du logo dans /public/brands (sans extension) ; absente = logo dessiné (BrandLogo) */
  file?: string
}

/**
 * Marques affichées sur le site (carrousel, pastilles des services, admin « Marques »).
 * Ordre : d’abord les marques d’utilitaires les plus courantes en France, puis les autres par ordre alphabétique.
 * Logos : images enregistrées dans le site (/public/brands), jamais chargées depuis un autre site.
 */
export const BRAND_LIST: BrandItem[] = [
  // utilitaires les plus courants
  { id: 'renault', name: 'Renault', file: 'renault' },
  { id: 'peugeot', name: 'Peugeot', file: 'peugeot' },
  { id: 'citroen', name: 'Citroën', file: 'citroen' },
  { id: 'fiat', name: 'Fiat', file: 'fiat' },
  { id: 'ford', name: 'Ford', file: 'ford' },
  { id: 'mercedes', name: 'Mercedes-Benz', file: 'mercedes' },
  { id: 'volkswagen', name: 'Volkswagen', file: 'volkswagen' },
  { id: 'iveco', name: 'Iveco' },
  { id: 'opel', name: 'Opel', file: 'opel' },
  { id: 'toyota', name: 'Toyota', file: 'toyota' },
  { id: 'nissan', name: 'Nissan', file: 'nissan' },
  { id: 'dacia', name: 'Dacia', file: 'dacia' },
  // toutes les autres, de A à Z
  { id: 'abarth', name: 'Abarth', file: 'abarth' },
  { id: 'alfaromeo', name: 'Alfa Romeo', file: 'alfa-romeo' },
  { id: 'audi', name: 'Audi', file: 'audi' },
  { id: 'avatr', name: 'Avatr', file: 'avatr' },
  { id: 'baic', name: 'BAIC', file: 'baic' },
  { id: 'bmw', name: 'BMW', file: 'bmw' },
  { id: 'byd', name: 'BYD', file: 'byd' },
  { id: 'changan', name: 'Changan', file: 'changan' },
  { id: 'chery', name: 'Chery', file: 'chery' },
  { id: 'cupra', name: 'Cupra', file: 'cupra' },
  { id: 'deepal', name: 'Deepal', file: 'deepal' },
  { id: 'denza', name: 'Denza', file: 'denza' },
  { id: 'dfsk', name: 'DFSK', file: 'dfsk' },
  { id: 'dongfeng', name: 'Dongfeng', file: 'dongfeng' },
  { id: 'ds', name: 'DS Automobiles', file: 'ds' },
  { id: 'exeed', name: 'Exeed', file: 'exeed' },
  { id: 'gac', name: 'GAC', file: 'gac' },
  { id: 'geely', name: 'Geely', file: 'geely' },
  { id: 'gwm', name: 'GWM', file: 'gwm' },
  { id: 'honda', name: 'Honda', file: 'honda' },
  { id: 'hyptec', name: 'Hyptec', file: 'hyptec' },
  { id: 'hyundai', name: 'Hyundai', file: 'hyundai' },
  { id: 'icaur', name: 'iCaur', file: 'icaur' },
  { id: 'jac', name: 'JAC', file: 'jac' },
  { id: 'jaecoo', name: 'Jaecoo', file: 'jaecoo' },
  { id: 'jaguar', name: 'Jaguar', file: 'jaguar' },
  { id: 'jeep', name: 'Jeep', file: 'jeep' },
  { id: 'jetour', name: 'Jetour', file: 'jetour' },
  { id: 'kgm', name: 'KGM', file: 'kgm' },
  { id: 'kia', name: 'Kia', file: 'kia' },
  { id: 'landrover', name: 'Land Rover', file: 'land-rover' },
  { id: 'leapmotor', name: 'Leapmotor', file: 'leapmotor' },
  { id: 'lexus', name: 'Lexus', file: 'lexus' },
  { id: 'lynkco', name: 'Lynk & Co', file: 'lynk-co' },
  { id: 'mahindra', name: 'Mahindra', file: 'mahindra' },
  { id: 'maserati', name: 'Maserati', file: 'maserati' },
  { id: 'mazda', name: 'Mazda', file: 'mazda' },
  { id: 'mg', name: 'MG', file: 'mg' },
  { id: 'mini', name: 'Mini', file: 'mini' },
  { id: 'mitsubishi', name: 'Mitsubishi', file: 'mitsubishi' },
  { id: 'omoda', name: 'Omoda', file: 'omoda' },
  { id: 'porsche', name: 'Porsche', file: 'porsche' },
  { id: 'rox', name: 'Rox', file: 'rox' },
  { id: 'seat', name: 'Seat', file: 'seat' },
  { id: 'seres', name: 'Seres', file: 'seres' },
  { id: 'skoda', name: 'Skoda', file: 'skoda' },
  { id: 'smart', name: 'Smart', file: 'smart' },
  { id: 'soueast', name: 'Soueast', file: 'soueast' },
  { id: 'suzuki', name: 'Suzuki', file: 'suzuki' },
  { id: 'volvo', name: 'Volvo', file: 'volvo' },
  { id: 'xpeng', name: 'XPeng', file: 'xpeng' },
  { id: 'zeekr', name: 'Zeekr', file: 'zeekr' },
]

/** Nom de fichier d’origine (wandaloo) → nom dans /public/brands */
export const WANDALOO_FILES: Record<string, string> = {
  'logo-Abarth-b': 'abarth', 'logo-ALFA-ROMEO': 'alfa-romeo', 'logo-Audi-b': 'audi', 'logo-AVATR': 'avatr', 'logo-BAIC-Motor': 'baic',
  'logo-BMW-b': 'bmw', 'logo-BYD': 'byd', 'logo-Changan': 'changan', 'logo-CHERY': 'chery', 'logo-Citroen-b': 'citroen', 'logo-Cupra-b': 'cupra',
  'logo-DACIA': 'dacia', 'logo-DEEPAL': 'deepal', 'logo-DENZA': 'denza', 'logo-DFSK': 'dfsk', 'logo-DONGFENG': 'dongfeng', 'logo-DS-b': 'ds',
  'logo-EXEED': 'exeed', 'logo-Fiat-b': 'fiat', 'logo-Ford-b': 'ford', 'logo-GAC': 'gac', 'logo-Geely-b': 'geely', 'logo-GWM': 'gwm',
  'logo-Honda-b': 'honda', 'logo-HYPTEC': 'hyptec', 'logo-Hyundai-b': 'hyundai', 'iCAUR-logo': 'icaur', 'logo-JAC': 'jac', 'logo-JAECOO': 'jaecoo',
  'logo-Jaguar-b': 'jaguar', 'logo-Jeep-b': 'jeep', 'logo-JETOUR': 'jetour', 'logo-KGM': 'kgm', 'logo-Kia-b': 'kia', 'logo-LandRover-b': 'land-rover',
  'logo-LEAPMOTOR': 'leapmotor', 'logo-Lexus-b': 'lexus', 'logo-LYNK-CO': 'lynk-co', 'logo-Mahindra': 'mahindra', 'logo-Maserati': 'maserati',
  'logo-Mazda-b': 'mazda', 'logo-Mercedes-b': 'mercedes', 'logo-MG-b': 'mg', 'logo-MINI-b': 'mini', 'logo-Mitsubishi': 'mitsubishi',
  'logo-Nissan-b': 'nissan', 'logo-OMODA': 'omoda', 'logo-Opel-b': 'opel', 'logo-Peugeot-b': 'peugeot', 'logo-Porsche': 'porsche',
  'logo-Renault-b': 'renault', 'logo-ROX': 'rox', 'logo-Seat-b': 'seat', 'logo-Seres-b': 'seres', 'logo-SKODA': 'skoda', 'logo-SMART': 'smart',
  'logo-SOUEAST-Black': 'soueast', 'logo-Suzuki-b': 'suzuki', 'logo-Toyota-b': 'toyota', 'logo-Volkswagen-b': 'volkswagen', 'logo-Volvo-b': 'volvo',
  'logo-XPENG': 'xpeng', 'logo-Zeekr': 'zeekr',
}
