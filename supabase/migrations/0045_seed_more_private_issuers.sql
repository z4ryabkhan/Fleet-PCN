-- Adds the four private operators queued since the automation-scoping
-- session (UK Parking Control, Excel Parking Services, Vehicle Control
-- Services, APCOA) — blocked until now on fetching their own sites.
--
-- Also settles the standing "could some portal-only operators secretly
-- take email too" question from that session: checked each one's own
-- appeal page directly. None do. UKPC's own site is explicit: "All
-- appeals must be made in writing via either post or the online appeals
-- submission form" — no email route at all. Excel's contact page lists an
-- email, but only for litigation/CCJ correspondence, with an explicit
-- instruction not to use it for appeals ("For appeals please use this
-- link"). VCS and APCOA's own sites likewise only ever link a portal for
-- appeals. So none of these four get an appeal_email or an 'email'
-- appeal_channel — there's nothing to verify because the operators
-- themselves don't offer it.
--
-- Evidence bar matches 0037 (the original seed): a primary source is
-- required only to resolve a genuine conflict between sources (as 0038/
-- 0039 did for Horizon/Euro Car Parks); where independent third-party
-- sources agree with no conflict found anywhere, that agreement is
-- sufficient, same as how TfL/ParkingEye/Civil Enforcement were
-- originally sourced.
--
-- Excel Parking Services is the one entry here with first-tier evidence
-- stronger than that bar: its own contact page (excelparkingservices.co.uk
-- /contact/) links "IPC Code of Practice" in its footer — a direct,
-- primary-source, self-published statement of IPC membership, which
-- resolves 0037's original BPA/IPC uncertainty for this operator for
-- good (the row it describes dropping it over).
insert into issuers (name, issuer_type, appeal_channel, portal_url, source_url, verified_at, tribunal_name, notes)
values
  (
    'UK Parking Control Ltd',
    'private_pcn',
    'portal',
    'https://ukpcappeals.co.uk/',
    'https://ukpcappeals.co.uk/',
    now(),
    'IAS',
    'UKPC''s own appeals site states appeals "must be made in writing via either post or the online appeals submission form" — no email route exists, confirmed directly on their site, so this is never a candidate for the paid email-send flow. IPC/IAS (not POPLA) per consistent, unconflicted third-party sources; not stated in those exact words on UKPC''s own public pages, so treat this tribunal name as the same evidence tier as the original TfL/ParkingEye/CEL seed, not as primary-sourced as Euro Car Parks/Horizon.'
  ),
  (
    'Excel Parking Services Ltd',
    'private_pcn',
    'portal',
    'https://excel.zatappeal.com/',
    'https://excelparkingservices.co.uk/contact/',
    now(),
    'IAS',
    'Resolves the BPA/IPC conflict 0037 dropped this operator over: their own contact page links "IPC Code of Practice" in its footer, a direct self-published statement of IPC membership — second-stage appeals are to IAS, not POPLA. Appeals must go through their zatappeal.com portal; their contact page explicitly says not to use their general contact form for appeals and gives a separate litigation-only email address for CCJ/court correspondence — that is not an appeal channel.'
  ),
  (
    'Vehicle Control Services Ltd',
    'private_pcn',
    'portal',
    'http://www.myparkingcharge.co.uk/',
    'https://vehiclecontrolservices.co.uk/',
    now(),
    'IAS',
    'Appeal portal (myparkingcharge.co.uk) confirmed from VCS''s own homepage — the same portal Excel Parking Services uses, whose IPC membership is itself primary-sourced (see that row). IPC/IAS per consistent, unconflicted third-party sources, same evidence tier as the original TfL/ParkingEye/CEL seed.'
  ),
  (
    'APCOA Parking UK Ltd',
    'private_pcn',
    'portal',
    'https://pcnpayments.apcoa.co.uk/pcnonline/index.php',
    'https://www.apcoa.co.uk/faqs/',
    now(),
    'POPLA',
    'Appeal portal linked directly from APCOA''s own FAQ page ("Appeal parking fine"). BPA/POPLA per consistent, unconflicted third-party sources (APCOA issues a POPLA verification code on rejection), same evidence tier as the original TfL/ParkingEye/CEL seed.'
  )
on conflict ((lower(name))) do update set
  issuer_type = excluded.issuer_type,
  appeal_channel = excluded.appeal_channel,
  portal_url = excluded.portal_url,
  source_url = excluded.source_url,
  verified_at = excluded.verified_at,
  tribunal_name = excluded.tribunal_name,
  notes = excluded.notes;
