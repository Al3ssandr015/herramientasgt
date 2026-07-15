import {
  Calculator,
  FileText,
  Code2,
  Image,
  GraduationCap,
  Bot,
} from "lucide-react";

export const categories = [
  {
    id: 1,
    title: "Finanzas",
    icon: Calculator,
    tools: 12,
    color: "bg-blue-100 text-blue-600",
  },
  {
    id: 2,
    title: "PDF",
    icon: FileText,
    tools: 15,
    color: "bg-red-100 text-red-600",
  },
  {
    id: 3,
    title: "Desarrollo",
    icon: Code2,
    tools: 18,
    color: "bg-purple-100 text-purple-600",
  },
  {
    id: 4,
    title: "Imágenes",
    icon: Image,
    tools: 9,
    color: "bg-green-100 text-green-600",
  },
  {
    id: 5,
    title: "Estudiantes",
    icon: GraduationCap,
    tools: 14,
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    id: 6,
    title: "IA",
    icon: Bot,
    tools: 6,
    color: "bg-cyan-100 text-cyan-600",
  },
];