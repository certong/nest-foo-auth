-- The billing portal is renamed to kira.
--
-- 'billing' stays allowed: rows written before the rename keep the name they
-- were written under (auth_event is a log, not rewritten), and a release from
-- before the rename can keep writing it while this migration is already applied.
ALTER TABLE "auth_event" DROP CONSTRAINT "auth_event_portal_check";
ALTER TABLE "auth_event"
  ADD CONSTRAINT "auth_event_portal_check" CHECK ("portal" IN ('billing', 'kira', 'studio'));
