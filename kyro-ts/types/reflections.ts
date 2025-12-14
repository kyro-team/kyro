export type ReflectionItem = {
  id?: string;
  reflection_id?: string;
  event: string;
  emotion?: string | null;
  intensity?: number | null;
  insight?: string | null;
  tags?: string[];
  contributors?: string[];
  context_info?: string | null;
  created_at?: string;
};

export type ReflectionSession = {
  id?: string;
  user_id?: string;
  notes?: string;
  metadata?: Record<string, any>;
  created_at?: string;
  items?: ReflectionItem[];
};
