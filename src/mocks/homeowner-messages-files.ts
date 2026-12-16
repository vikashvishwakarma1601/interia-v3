export type MessageFilesTab = "all" | "images" | "docs" | "drafts";

export interface MessageSharedImage {
  id: string;
  src: string;
  alt: string;
}

export interface MessageSharedDocument {
  id: string;
  name: string;
  meta: string;
  variant: "pdf" | "doc";
}

export const MESSAGE_SHARED_IMAGES: MessageSharedImage[] = [
  {
    id: "i1",
    src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=400&h=400&fit=crop&q=80",
    alt: "",
  },
  {
    id: "i2",
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=400&fit=crop&q=80",
    alt: "",
  },
  {
    id: "i3",
    src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=400&h=400&fit=crop&q=80",
    alt: "",
  },
];

export const MESSAGE_SHARED_DOCUMENTS: MessageSharedDocument[] = [
  {
    id: "d1",
    name: "Project_Quote_v2.pdf",
    meta: "1.2 MB • Oct 24, 2023",
    variant: "pdf",
  },
  {
    id: "d2",
    name: "Material_List.docx",
    meta: "45 KB • Oct 22, 2023",
    variant: "doc",
  },
];
