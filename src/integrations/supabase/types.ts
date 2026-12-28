export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      affiliated_members: {
        Row: {
          affiliation: string
          biography: string
          country: string
          created_at: string
          full_name: string
          id: string
          organisation: string
          photo_url: string
          profile_url: string
          published: boolean
          role_title: string
          section: string
          sort_order: number
          source_url: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          affiliation?: string
          biography?: string
          country?: string
          created_at?: string
          full_name: string
          id?: string
          organisation?: string
          photo_url?: string
          profile_url?: string
          published?: boolean
          role_title: string
          section?: string
          sort_order?: number
          source_url?: string
          updated_at?: string
        }
        Update: {
          affiliation?: string
          biography?: string
          country?: string
          created_at?: string
          full_name?: string
          id?: string
          organisation?: string
          photo_url?: string
          profile_url?: string
          published?: boolean
          role_title?: string
          section?: string
          sort_order?: number
          source_url?: string
          updated_at?: string
        }
        Relationships: []
      }
      articles: {
        Row: {
          author_name: string
          author_role: string
          body: string
          category: string
          created_at: string
          id: string
          published: boolean
          published_at: string
          slug: string
          summary: string
          title: string
        }
        ComputedFields: never
        Insert: {
          author_name: string
          author_role?: string
          body: string
          category: string
          created_at?: string
          id?: string
          published?: boolean
          published_at?: string
          slug: string
          summary: string
          title: string
        }
        Update: {
          author_name?: string
          author_role?: string
          body?: string
          category?: string
          created_at?: string
          id?: string
          published?: boolean
          published_at?: string
          slug?: string
          summary?: string
          title?: string
        }
        Relationships: []
      }
      enquiries: {
        Row: {
          consent: boolean
          created_at: string
          email: string
          full_name: string
          id: string
          kind: string
          message: string
          organisation: string
          status: string
        }
        ComputedFields: never
        Insert: {
          consent: boolean
          created_at?: string
          email: string
          full_name: string
          id?: string
          kind: string
          message: string
          organisation?: string
          status?: string
        }
        Update: {
          consent?: boolean
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          kind?: string
          message?: string
          organisation?: string
          status?: string
        }
        Relationships: []
      }
      leadership_entries: {
        Row: {
          affiliation: string
          appointment_status: string
          biography: string
          expertise: string
          id: string
          name: string
          published: boolean
          role_title: string
        }
        ComputedFields: never
        Insert: {
          affiliation?: string
          appointment_status?: string
          biography?: string
          expertise?: string
          id?: string
          name: string
          published?: boolean
          role_title: string
        }
        Update: {
          affiliation?: string
          appointment_status?: string
          biography?: string
          expertise?: string
          id?: string
          name?: string
          published?: boolean
          role_title?: string
        }
        Relationships: []
      }
      membership_applications: {
        Row: {
          category: string
          consent: boolean
          country: string
          created_at: string
          email: string
          expertise: string
          full_name: string
          id: string
          internal_notes: string
          organisation: string
          professional_role: string
          profile_url: string
          statement: string
          status: string
        }
        ComputedFields: never
        Insert: {
          category: string
          consent: boolean
          country: string
          created_at?: string
          email: string
          expertise: string
          full_name: string
          id?: string
          internal_notes?: string
          organisation: string
          professional_role: string
          profile_url?: string
          statement: string
          status?: string
        }
        Update: {
          category?: string
          consent?: boolean
          country?: string
          created_at?: string
          email?: string
          expertise?: string
          full_name?: string
          id?: string
          internal_notes?: string
          organisation?: string
          professional_role?: string
          profile_url?: string
          statement?: string
          status?: string
        }
        Relationships: []
      }
      partnership_enquiries: {
        Row: {
          collaboration_area: string
          consent: boolean
          contact_name: string
          country: string
          created_at: string
          description: string
          email: string
          id: string
          organisation_name: string
          organisation_type: string
          status: string
          website: string
        }
        ComputedFields: never
        Insert: {
          collaboration_area: string
          consent: boolean
          contact_name: string
          country: string
          created_at?: string
          description: string
          email: string
          id?: string
          organisation_name: string
          organisation_type: string
          status?: string
          website?: string
        }
        Update: {
          collaboration_area?: string
          consent?: boolean
          contact_name?: string
          country?: string
          created_at?: string
          description?: string
          email?: string
          id?: string
          organisation_name?: string
          organisation_type?: string
          status?: string
          website?: string
        }
        Relationships: []
      }
      public_settings: {
        Row: {
          email: string
          id: string
          postal_address: string
          published: boolean
          telephone: string
        }
        ComputedFields: never
        Insert: {
          email?: string
          id?: string
          postal_address?: string
          published?: boolean
          telephone?: string
        }
        Update: {
          email?: string
          id?: string
          postal_address?: string
          published?: boolean
          telephone?: string
        }
        Relationships: []
      }
      research_content: {
        Row: {
          applications: string
          challenges: string
          collaboration: string
          overview: string
          published: boolean
          short_title: string
          slug: string
          sort_order: number
          summary: string
          themes: string[]
          title: string
        }
        ComputedFields: never
        Insert: {
          applications?: string
          challenges?: string
          collaboration?: string
          overview: string
          published?: boolean
          short_title: string
          slug: string
          sort_order?: number
          summary: string
          themes?: string[]
          title: string
        }
        Update: {
          applications?: string
          challenges?: string
          collaboration?: string
          overview?: string
          published?: boolean
          short_title?: string
          slug?: string
          sort_order?: number
          summary?: string
          themes?: string[]
          title?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin"],
    },
  },
} as const
