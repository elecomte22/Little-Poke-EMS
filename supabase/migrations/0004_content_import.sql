-- Idempotent importer for study content. Takes the JSON produced by
-- scripts/build-content-json.mjs. Callable only by the database owner (SQL editor / migrations).
create function private.import_content(doc jsonb) returns text
language plpgsql security definer set search_path = public as $$
declare
  cert text := doc->>'cert';
  m jsonb; qq jsonb; s jsonb; t jsonb; it jsonb;
  mid uuid; qid uuid; sid uuid; did uuid;
  i int; j int;
  nq int := 0; nm int := 0; ns int := 0; ni int := 0;
begin
  for m, i in select value, ordinality::int from jsonb_array_elements(coalesce(doc->'modules', '[]')) with ordinality loop
    select id into did from domains where cert_id = cert and name = m->>'domain';
    insert into modules (slug, cert_id, domain_id, title, summary, body, sort_order)
    values (m->>'slug', cert, did, m->>'title', m->>'summary', m->>'body', i)
    on conflict (slug) do update set domain_id = excluded.domain_id, title = excluded.title,
      summary = excluded.summary, body = excluded.body, sort_order = excluded.sort_order
    returning id into mid;
    nm := nm + 1;
    for qq in select value from jsonb_array_elements(coalesce(m->'questions', '[]')) loop
      insert into questions (external_key, cert_id, domain_id, module_id, type, stem, explanation, difficulty, status)
      values (qq->>'k', cert, did, mid, 'single', qq->>'q', qq->>'x', coalesce((qq->>'d')::smallint, 2), 'published')
      on conflict (external_key) do update set domain_id = excluded.domain_id, module_id = excluded.module_id,
        stem = excluded.stem, explanation = excluded.explanation, difficulty = excluded.difficulty, updated_at = now()
      returning id into qid;
      delete from question_choices where question_id = qid;
      insert into question_choices (question_id, label, is_correct, rationale, sort_order)
      select qid, c.value #>> '{}', (c.ordinality - 1) = (qq->>'a')::int,
             qq->'r'->>((c.ordinality - 1)::int), c.ordinality - 1
      from jsonb_array_elements(qq->'c') with ordinality c;
      nq := nq + 1;
    end loop;
  end loop;

  for s, i in select value, ordinality::int from jsonb_array_elements(coalesce(doc->'matching', '[]')) with ordinality loop
    select id into did from domains where cert_id = cert and name = s->>'domain';
    insert into matching_sets (slug, cert_id, domain_id, module_id, title, description, sort_order)
    values (s->>'slug', cert, did, (select id from modules where slug = s->>'module'), s->>'title', s->>'description', i)
    on conflict (slug) do update set domain_id = excluded.domain_id, module_id = excluded.module_id,
      title = excluded.title, description = excluded.description, sort_order = excluded.sort_order
    returning id into sid;
    delete from matching_pairs where set_id = sid;
    insert into matching_pairs (set_id, term, match, sort_order)
    select sid, p.value->>0, p.value->>1, p.ordinality - 1
    from jsonb_array_elements(s->'pairs') with ordinality p;
    ns := ns + 1;
  end loop;

  -- media: { topics: [[slug, name, parentSlug|null, order]], items: [[type, title, url, channel, description, topicSlug]] }
  for t in select value from jsonb_array_elements(coalesce(doc->'media'->'topics', '[]')) loop
    insert into media_topics (slug, name, parent_id, sort_order)
    values (t->>0, t->>1, (select id from media_topics where slug = t->>2), (t->>3)::int)
    on conflict (slug) do update set name = excluded.name, parent_id = excluded.parent_id, sort_order = excluded.sort_order;
  end loop;
  for it in select value from jsonb_array_elements(coalesce(doc->'media'->'items', '[]')) loop
    insert into media_items (kind, item_type, title, url, channel, description, topic_id, approved)
    values ('youtube', it->>0, it->>1, it->>2, it->>3, it->>4, (select id from media_topics where slug = it->>5), true)
    on conflict (url) do update set item_type = excluded.item_type, title = excluded.title, channel = excluded.channel,
      description = excluded.description, topic_id = excluded.topic_id;
    ni := ni + 1;
  end loop;

  return format('%s modules, %s questions, %s matching sets, %s media items', nm, nq, ns, ni);
end $$;

revoke execute on function private.import_content(jsonb) from public, anon, authenticated;
