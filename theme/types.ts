export interface Palette {
  gradients: {
    reviews: string;
    primary: string;
    features: string;
  };
}
export interface PaletteOptions {
  gradients?: {
    reviews?: string;
    primary?: string;
    features?: string;
  };
}
export interface TypeBackground {
  primary?: string;
  secondary?: string;
  tertiary?: string;
  advantages?: string;
  reviews?: string;
  reviewsList?: string;
  reviewsListItems?: string;
  swiperSlide?: string;
  totalSum?: string;
}

export interface TypographyVariants {
  fontSizes: number[];
}

export interface TypographyVariantsOptions {
  fontSizes?: number[];
}
