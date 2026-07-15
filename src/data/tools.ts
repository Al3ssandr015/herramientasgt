import {
  Calculator,
  QrCode,
  FileText,
  Braces,
} from "lucide-react";

import type { Tool } from "../types/tool";

export const popularTools: Tool[] = [
  {
    id: 1,
    slug: "calculadora-iva",
    title: "Calculadora IVA",
    description: "Calcula el IVA de cualquier cantidad.",
    category: "finance",
    keywords: ["iva", "guatemala", "calculadora iva"],
    icon: Calculator,
    color: "bg-blue-100 text-blue-600",
    featured: true,
  },
  {
    id: 2,
    slug: "generador-qr",
    title: "Generador QR",
    description: "Genera códigos QR al instante.",
    category: "utilities",
    keywords: ["qr", "codigo qr", "generador"],
    icon: QrCode,
    color: "bg-green-100 text-green-600",
    featured: true,
  },
  {
    id: 3,
    slug: "pdf-a-word",
    title: "PDF a Word",
    description: "Convierte archivos PDF a Word.",
    category: "pdf",
    keywords: ["pdf", "word", "convertidor"],
    icon: FileText,
    color: "bg-red-100 text-red-600",
    featured: true,
  },
  {
    id: 4,
    slug: "json-formatter",
    title: "JSON Formatter",
    description: "Formatea y valida JSON.",
    category: "developer",
    keywords: ["json", "formatter", "developer"],
    icon: Braces,
    color: "bg-purple-100 text-purple-600",
    featured: true,
  },
];