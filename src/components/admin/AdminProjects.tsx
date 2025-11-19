// src/components/admin/AdminProjects.tsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../ThemeContext";
import { ProjectData, LocalizedText } from "../../types/adminData";
import { LocalizedInput } from "../../context/LocalizedInput";
import { useAdminContext } from "../../context/AdminDataContext";

export default function AdminProjects() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { data, updateSection, generateId } = useAdminContext();

  const projects = (data.projects as ProjectData[]) || [];

  const initialLocalizedText: LocalizedText = { fr: "", en: "", de: "", tr: "" };
  const initialNewProject: Omit<ProjectData, "_id"> = {
    title: initialLocalizedText,
    description: initialLocalizedText,
    technologies: [],
    github: "",
    demo: "",
    image: ""
  };

  const [newProject, setNewProject] = useState(initialNewProject);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingProject, setEditingProject] = useState<ProjectData | null>(null);

  const handleLocalizedUpdate = (
    project: ProjectData | Omit<ProjectData, "_id">,
    field: "title" | "description",
    lang: string,
    value: string
  ) => {
    const newLocalizedText = { ...project[field], [lang]: value };
    return { ...project, [field]: newLocalizedText };
  };

  // ➕ Ajouter un nouveau projet
  const handleAdd = () => {
    if (!newProject.title.fr || !newProject.description.fr)
      return alert("⚠️ Titre et Description (FR) requis !");
    const newP: ProjectData = {
      _id: generateId(),
      ...newProject,
      technologies: newProject.technologies
        .join(",")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };
    updateSection("projects", [...projects, newP]);
    setNewProject(initialNewProject);
  };

  // 🗑 Supprimer un projet
  const handleDelete = (id: string) =>
    updateSection("projects", projects.filter((p) => p._id !== id));

  // ✏ Modifier un projet
  const handleEdit = (project: ProjectData) => {
    setEditingId(project._id!);
    setEditingProject({
      ...project,
      technologies: project.technologies.join(", "),
    } as any);
  };

  // 💾 Sauvegarder les modifications
  const handleSave = () => {
    if (!editingProject) return;
    const savedProject: ProjectData = {
      ...editingProject,
      technologies: (editingProject.technologies as any as string)
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };
    updateSection(
      "projects",
      projects.map((p) => (p._id === editingId ? savedProject : p))
    );
    setEditingId(null);
    setEditingProject(null);
  };

  const inputStyle = `w-full p-2 rounded border outline-none ${
    isDark ? "bg-slate-700 text-white" : "bg-gray-100 text-gray-800"
  }`;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6">
      <h2 className="text-3xl font-bold mb-6 text-center text-blue-400">
        Gestion des Projets
      </h2>

      {/* 🔹 Formulaire d’ajout d’un projet */}
      <div
        className={`p-6 mb-8 rounded-lg shadow-md ${
          isDark ? "bg-slate-800/60" : "bg-white/60"
        } backdrop-blur-lg`}
      >
        <h3 className="font-semibold mb-3 text-lg text-blue-300">
          Ajouter un projet
        </h3>

        <LocalizedInput
          label="Titre"
          localizedText={newProject.title}
          onUpdate={(lang, value) =>
            setNewProject(
              handleLocalizedUpdate(newProject, "title", lang, value) as any
            )
          }
        />
        <LocalizedInput
          label="Description"
          localizedText={newProject.description}
          onUpdate={(lang, value) =>
            setNewProject(
              handleLocalizedUpdate(
                newProject,
                "description",
                lang,
                value
              ) as any
            )
          }
          type="textarea"
        />

        <input
          placeholder="Technologies (séparées par des virgules)"
          value={newProject.technologies.join(", ")}
          onChange={(e) =>
            setNewProject({
              ...newProject,
              technologies: e.target.value
                .split(",")
                .map((t) => t.trim())
                .filter(Boolean),
            })
          }
          className={inputStyle}
        />

        <input
          placeholder="Lien GitHub"
          value={newProject.github}
          onChange={(e) => setNewProject({ ...newProject, github: e.target.value })}
          className={inputStyle}
        />

        <input
          placeholder="Lien Démo"
          value={newProject.demo}
          onChange={(e) => setNewProject({ ...newProject, demo: e.target.value })}
          className={inputStyle}
        />

        <input
          placeholder="Image URL"
          value={newProject.image}
          onChange={(e) => setNewProject({ ...newProject, image: e.target.value })}
          className={inputStyle}
        />

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleAdd}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded mt-3"
        >
          ➕ Ajouter
        </motion.button>
      </div>

      {/* 🔹 Liste des projets existants */}
      <AnimatePresence>
        {projects.map((p) => (
          <motion.div
            key={p._id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`p-4 mb-4 rounded-lg shadow-md ${
              isDark ? "bg-slate-800/60" : "bg-white/70"
            }`}
          >
            {editingId === p._id ? (
              <div>
                <LocalizedInput
                  label="Titre"
                  localizedText={editingProject!.title}
                  onUpdate={(lang, value) =>
                    setEditingProject(
                      handleLocalizedUpdate(editingProject!, "title", lang, value) as any
                    )
                  }
                />
                <LocalizedInput
                  label="Description"
                  localizedText={editingProject!.description}
                  onUpdate={(lang, value) =>
                    setEditingProject(
                      handleLocalizedUpdate(editingProject!, "description", lang, value) as any
                    )
                  }
                  type="textarea"
                />
                {/* ✅ Correction du champ technologies */}
                <input
                  value={(editingProject!.technologies as any).toString()}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject!,
                      technologies: e.target.value
                        .split(",")
                        .map((t) => t.trim())
                        .filter(Boolean),
                    })
                  }
                  className={inputStyle}
                />
                <input
                  value={editingProject!.github}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject!, github: e.target.value })
                  }
                  className={inputStyle}
                />
                <input
                  value={editingProject!.demo}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject!, demo: e.target.value })
                  }
                  className={inputStyle}
                />
                <input
                  value={editingProject!.image}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject!, image: e.target.value })
                  }
                  className={inputStyle}
                />
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={handleSave}
                    className="bg-green-600 text-white px-3 py-1 rounded"
                  >
                    💾 Sauvegarder
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="bg-gray-500 text-white px-3 py-1 rounded"
                  >
                    ✖ Annuler
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-semibold text-lg">{p.title.fr}</h4>
                  <p className="text-sm text-gray-400">{p.description.fr}</p>
                  <p className="text-xs text-blue-400 mt-1">
                    {p.technologies.join(", ")}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(p)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    ✏ Modifier
                  </button>
                  <button
                    onClick={() => handleDelete(p._id!)}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    🗑 Supprimer
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
