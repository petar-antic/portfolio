export type ServiceImage = {
  src: string;
  alt: string;
};

export type Service = {
  title: string;
  description: string;
  images: ServiceImage[];
};
