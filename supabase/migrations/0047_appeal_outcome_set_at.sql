-- "Latest decisions" feed (fleet dashboard, 2026-12, modelled on a
-- competitor's fleet panel) needs to know WHEN an appeal was marked Won
-- or Lost to show recent decisions first — appeals.created_at is when
-- the draft was written, not when setOutcomeAction recorded a decision,
-- and nothing else on this table captures that moment. Same pattern as
-- paid_at/details_confirmed_at elsewhere in this schema: one nullable
-- timestamp for one specific thing happening, not a generic updated_at.

alter table appeals add column if not exists outcome_set_at timestamptz;
