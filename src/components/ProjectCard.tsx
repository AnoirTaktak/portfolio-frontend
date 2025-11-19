import React, { useMemo } from "react";
import { motion } from "framer-motion";
// Assurez-vous d'importer LocalizedText depuis la bonne source
import { LocalizedText } from "../types"; 
import { useTheme } from "./ThemeContext";
import { useLanguage } from "../context/LanguageContext";

// Définition de l'interface ProjectData
export interface ProjectData {
  _id?: string;
  title: string | LocalizedText;
  description: string | LocalizedText;
  technologies: string[];
  github?: string;
  demo?: string;
  image?: string;
  createdAt?: string;
  updatedAt?: string;
}

// Couleurs aléatoires pour le placeholder (ajoutez-en d'autres si vous voulez)
const PLACEHOLDER_COLORS = [
    "#3498db", // Bleu
    "#2ecc71", // Vert
    "#e74c3c", // Rouge
    "#9b59b6", // Violet
    "#f1c40f", // Jaune
    "#1abc9c", // Cyan
];

export default function ProjectCard({ project }: { project?: ProjectData | null }) {
  if (!project) return null;

  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { language, t } = useLanguage();

  // 1. Déterminer une couleur de fond aléatoire basée sur l'ID du projet pour la cohérence
  const randomColor = useMemo(() => {
    // Utilise l'ID pour s'assurer que l'icône ne change pas au re-render
    const hash = project._id 
        ? project._id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
        : Math.floor(Math.random() * 1000); // Fallback si pas d'ID
    const colorIndex = hash % PLACEHOLDER_COLORS.length;
    return PLACEHOLDER_COLORS[colorIndex];
  }, [project._id]);


  // Fonction utilitaire pour extraire le texte multilingue
  const getText = (value?: string | LocalizedText): string => {
    if (!value) return "";
    if (typeof value === "string") return value;
    
    const localizedValue = value as Record<string, string | undefined>;
    return localizedValue[language] || localizedValue.fr || "";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.35 }}
      className={`rounded-lg p-4 shadow-md transition transform flex flex-col h-full ${ // 💡 AJOUT : h-full et flex flex-col
        isDark ? "bg-slate-800 text-gray-100" : "bg-white text-slate-800"
      }`}
      style={{ border: `1px solid ${isDark ? "#334155" : "#e2e8f0"}` }}
    >
      
      {/* 2. SECTION IMAGE/PLACEHOLDER AVEC HAUTEUR FIXE */}
      {project.image ? (
        <img
          src={project.image}
          // Alt text traduit
          alt={getText(project.title)} 
          className="w-full h-40 object-cover rounded-md mb-3" // 💡 HAUTEUR FIXE : h-40
          loading="lazy"
        />
      ) : (
        // 3. PLACEHOLDER DE COULEUR ALÉATOIRE SANS ALT
        <div 
          className="w-full h-40 rounded-md mb-3 flex justify-center items-center text-2xl font-bold text-white" 
          style={{ backgroundColor: randomColor }} // 💡 COULEUR ALÉATOIRE
        >
            {getText(project.title).slice(0, 1)} {/* Affiche la première lettre du titre */}
        </div>
      )}

      <h3 className="text-lg font-semibold mb-2">{getText(project.title)}</h3>
      
      {/* 4. Description avec une hauteur définie ou flexible (important pour la mise en page) */}
      <p className="text-sm text-gray-400 mb-3 flex-grow">{getText(project.description)}</p> {/* 💡 AJOUT : flex-grow */}
      
      {/* Technologies */}
      <div className="flex flex-wrap gap-2 mt-auto"> {/* 💡 AJOUT : mt-auto pour pousser en bas */}
        {project.technologies?.map((t) => (
          <span 
            key={t} 
            className={`text-xs px-2 py-1 rounded font-medium ${
              isDark ? "bg-blue-900/40 text-blue-300" : "bg-blue-100 text-blue-700"
            }`}
          >
            {t}
          </span>
        ))}
      </div>
      
      {/* Liens (toujours au bas de la carte) */}
      <div className="mt-3 flex gap-4 text-sm font-medium">
        {project.github && (
          <a 
            href={project.github} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-blue-500 hover:text-blue-400 transition"
          >
            {t("code")}
          </a>
        )}
        {project.demo && (
          <a 
            href={project.demo} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-green-500 hover:text-green-400 transition"
          >
            {t("demo")}
          </a>
        )}
      </div>
    </motion.div>
  );
}