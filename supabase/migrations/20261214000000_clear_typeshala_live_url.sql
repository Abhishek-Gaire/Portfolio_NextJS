-- Clear the Typeshala row's live_url.
--
-- The column currently holds https://gitlab.com/abhishek_gaire/typeshala/-/releases
-- (20260929000001_seed_2026_projects.sql:59), which the case study renders as a
-- "Live site" button. It is not a live site: it is the release list on GitLab.
-- The actual Typeshala site is already the primary "Download" button on
-- /projects/typeshala, mapped by title in lib/project-links.ts, and the repo is
-- still reachable through github_url ("View code"). So this column is the only
-- wrong link on the row, and the UI hides it when it is null.
--
-- Two consumers guard on the value and both stop rendering the link:
--   components/projects/ProjectDetail.tsx  -> "Live site" button
--   components/projects/ProjectsPageClient.tsx -> "Live" chip on the card
--
-- If a real live URL exists later, set it again rather than restoring the
-- releases URL under a label that promises something else.
--
-- Run this ONCE, in the Supabase SQL editor or via `supabase db push`.

update "Projects"
set "live_url" = null
where slug = 'typeshala';

-- Fail loudly rather than silently updating zero rows. An UPDATE ... WHERE on a
-- bad slug reports success and changes nothing, which is the bug shape
-- 20260929000003 records. Also asserts the repo link survived: clearing
-- live_url must not leave the row with no outbound link at all.
do $$
begin
  if not exists (
    select 1 from "Projects"
    where slug = 'typeshala'
      and "live_url" is null
      and "github_url" is not null
  ) then
    raise exception 'typeshala did not pick up live_url = null, or lost its github_url';
  end if;
end;
$$;

select slug, title, "live_url", "github_url"
from "Projects"
where slug = 'typeshala';
