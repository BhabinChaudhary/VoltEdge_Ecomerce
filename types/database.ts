export type UserRole = "customer" | "admin";
export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded";
export type PaymentStatus =
  | "pending"
  | "authorized"
  | "captured"
  | "failed"
  | "refunded";

/** Required by @supabase/supabase-js v2.49+ table typings */
type EmptyRelationships = [];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          avatar_url: string | null;
          phone: string | null;
          role: UserRole;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          avatar_url?: string | null;
          phone?: string | null;
          role?: UserRole;
        };
        Update: Partial<Database["public"]["Tables"]["profiles"]["Insert"]>;
        Relationships: EmptyRelationships;
      };
      categories: {
        Row: {
          id: string;
          slug: string;
          name: string;
          description: string | null;
          image_url: string | null;
          sort_order: number;
          created_at: string;
        };
        Insert: {
          slug: string;
          name: string;
          description?: string | null;
          image_url?: string | null;
          sort_order?: number;
        };
        Update: Partial<Database["public"]["Tables"]["categories"]["Insert"]>;
        Relationships: EmptyRelationships;
      };
      products: {
        Row: {
          id: string;
          legacy_id: string | null;
          slug: string;
          category_id: string;
          name: string;
          brand: string;
          price: number;
          original_price: number | null;
          description: string;
          short_description: string;
          images: string[];
          rating: number;
          review_count: number;
          stock_quantity: number;
          in_stock: boolean;
          featured: boolean;
          trending: boolean;
          tags: string[];
          specs: { label: string; value: string }[];
          energy_rating: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["products"]["Row"],
          "id" | "created_at" | "updated_at"
        > & { id?: string };
        Update: Partial<Database["public"]["Tables"]["products"]["Insert"]>;
        Relationships: EmptyRelationships;
      };
      carts: {
        Row: {
          id: string;
          user_id: string;
          created_at: string;
          updated_at: string;
        };
        Insert: { user_id: string };
        Update: Record<string, never>;
        Relationships: EmptyRelationships;
      };
      cart_items: {
        Row: {
          id: string;
          cart_id: string;
          product_id: string;
          quantity: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          cart_id: string;
          product_id: string;
          quantity?: number;
        };
        Update: { quantity?: number };
        Relationships: EmptyRelationships;
      };
      wishlists: {
        Row: {
          id: string;
          user_id: string;
          created_at: string;
        };
        Insert: { user_id: string };
        Update: Record<string, never>;
        Relationships: EmptyRelationships;
      };
      wishlist_items: {
        Row: {
          id: string;
          wishlist_id: string;
          product_id: string;
          created_at: string;
        };
        Insert: { wishlist_id: string; product_id: string };
        Update: Record<string, never>;
        Relationships: EmptyRelationships;
      };
      orders: {
        Row: {
          id: string;
          user_id: string;
          order_number: string;
          status: OrderStatus;
          subtotal: number;
          tax: number;
          shipping: number;
          total: number;
          shipping_address: Record<string, unknown>;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          order_number: string;
          status?: OrderStatus;
          subtotal: number;
          tax: number;
          shipping: number;
          total: number;
          shipping_address: Record<string, unknown>;
          notes?: string | null;
        };
        Update: {
          status?: OrderStatus;
          notes?: string | null;
          subtotal?: number;
          tax?: number;
          shipping?: number;
          total?: number;
        };
        Relationships: EmptyRelationships;
      };
      order_items: {
        Row: {
          id: string;
          order_id: string;
          product_id: string | null;
          quantity: number;
          unit_price: number;
          product_snapshot: Record<string, unknown>;
          created_at: string;
        };
        Insert: {
          order_id: string;
          product_id?: string | null;
          quantity: number;
          unit_price: number;
          product_snapshot?: Record<string, unknown>;
        };
        Update: Record<string, never>;
        Relationships: EmptyRelationships;
      };
      reviews: {
        Row: {
          id: string;
          product_id: string;
          user_id: string;
          rating: number;
          title: string;
          body: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          product_id: string;
          user_id: string;
          rating: number;
          title: string;
          body?: string;
        };
        Update: Partial<
          Pick<
            Database["public"]["Tables"]["reviews"]["Insert"],
            "rating" | "title" | "body"
          >
        >;
        Relationships: EmptyRelationships;
      };
      payments: {
        Row: {
          id: string;
          order_id: string;
          user_id: string;
          amount: number;
          currency: string;
          status: PaymentStatus;
          provider: string;
          provider_reference: string | null;
          metadata: Record<string, unknown>;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          order_id: string;
          user_id: string;
          amount: number;
          currency?: string;
          status?: PaymentStatus;
          provider?: string;
          provider_reference?: string | null;
          metadata?: Record<string, unknown>;
        };
        Update: Partial<Database["public"]["Tables"]["payments"]["Insert"]>;
        Relationships: EmptyRelationships;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}

export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type DbProduct = Database["public"]["Tables"]["products"]["Row"];
export type DbOrder = Database["public"]["Tables"]["orders"]["Row"];
