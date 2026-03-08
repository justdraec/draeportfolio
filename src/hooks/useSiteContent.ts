import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

interface SiteContentRow {
  id: string;
  section: string;
  key: string;
  value: any;
  updated_at: string;
}

const fetchSiteContent = async (): Promise<SiteContentRow[]> => {
  const { data, error } = await supabase
    .from("site_content")
    .select("*");
  if (error) throw error;
  return (data as SiteContentRow[]) || [];
};

export const useSiteContent = () => {
  const { data: rows = [], isLoading } = useQuery({
    queryKey: ["site_content"],
    queryFn: fetchSiteContent,
    staleTime: 1000 * 60 * 5,
  });

  const getContent = <T = string>(section: string, key: string, defaultValue: T): T => {
    const row = rows.find((r) => r.section === section && r.key === key);
    if (!row) return defaultValue;
    return row.value as T;
  };

  return { rows, isLoading, getContent };
};

export const useUpsertContent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (items: { section: string; key: string; value: any }[]) => {
      for (const item of items) {
        const { error } = await supabase
          .from("site_content")
          .upsert(
            { section: item.section, key: item.key, value: item.value, updated_at: new Date().toISOString() } as any,
            { onConflict: "section,key" }
          );
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["site_content"] });
    },
  });
};
