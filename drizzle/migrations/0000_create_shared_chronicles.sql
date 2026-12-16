CREATE TABLE public.shared_chronicles (
  id text PRIMARY KEY,
  data jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.shared_chronicles TO service_role;
ALTER TABLE public.shared_chronicles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "No direct access" ON public.shared_chronicles FOR SELECT TO authenticated USING (false);

CREATE FUNCTION public.save_chronicle(p_data jsonb)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  new_id text := substr(replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''), 1, 20);
BEGIN
  IF p_data IS NULL OR jsonb_typeof(p_data) <> 'object' THEN
    RAISE EXCEPTION 'invalid chronicle';
  END IF;
  IF octet_length(p_data::text) > 900000 THEN
    RAISE EXCEPTION 'chronicle too large';
  END IF;
  INSERT INTO public.shared_chronicles (id, data) VALUES (new_id, p_data);
  RETURN new_id;
END;
$$;

CREATE FUNCTION public.get_chronicle(p_id text)
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT data FROM public.shared_chronicles WHERE id = p_id;
$$;

REVOKE EXECUTE ON FUNCTION public.save_chronicle(jsonb) FROM public;
REVOKE EXECUTE ON FUNCTION public.get_chronicle(text) FROM public;
GRANT EXECUTE ON FUNCTION public.save_chronicle(jsonb) TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.get_chronicle(text) TO anon, authenticated, service_role;