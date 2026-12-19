// usage: node validate_ep.js [episode.js] [majorIds comma list|-] [sims per fork path] [--save=<save.md>[,<save.md>...]] [--no-prior] [--fork=<choiceId>[,...]] [--canon-only|--random-too]
//   --canon-only: run only the canon-save paths (no random-earlier-save sims); a missing save file is then an ERROR.
//   Default ON from S1E06 (STANDING RULE in DECISIONS: write only for the player's path); --random-too turns it off.
//   --fork= also enumerates the named inline choices as forks (e.g. --fork=e4c9_numbers for E4's short "Ask" road).
//   Canon mode reads room/story/save_after_<id>.md for EVERY earlier episode in the manifest (for s1e04: s1e01 + s1e02 + s1e03).
//   e.g. node room/tools/validate_ep.js game/episodes/s1e02.js
// Structural validator for a CC.registerEpisode file. Static checks + simulated playthroughs
// (fork choices enumerated, inline choices sampled) using the engine's own block semantics.
// Forks = choices whose options lead to different scenes (auto-detected). Earlier episodes (from manifest.js in the
// same folder, by season/number) are loaded so cross-episode chose()/flags/cast resolve as they do in the engine
// (engine keeps stats/flags/history/cast across episodes). Each simulated run first plays the earlier episodes with
// random choices (so the recap/conds are exercised against many saves); with a canon save (auto: room/story/
// save_after_<prev id>.md, or --save=) the canon path is also reported, forcing the earlier episodes' choices by tag.
const fs = require('fs'), vm = require('vm'), path = require('path');
const argv = process.argv.slice(2), opts = argv.filter(a => a.startsWith('--')), pos = argv.filter(a => !a.startsWith('--'));
const optVal = k => { const o = opts.find(a => a.startsWith('--' + k + '=')); return o ? o.slice(k.length + 3) : null; };
const file = path.resolve(pos[0] || __dirname + '/../../game/episodes/s1e01.js');
const DEFAULT_MAJORS = {
  s1e01: 'c01_dock,c02_hand,c03_wrist,c06_guesses,c07_argument,c08_deserved,c09_herq,c09b_hisq,c10_texts,c11_last',
  s1e02: 'e2c1_ruthann,e2c2_first,e2c3_ring,e2c4_seminar,e2c5_pyle,e2c6_eku,e2c7_youlie,e2c8_option,e2c9_rule4,e2c10_hisq',
  s1e03: 'e3c1_door,e3c2_kincaid,e3c3_warsaw,e3c4_kyle,e3c5_jackass,e3c6_whatarewe,e3c7_debate,e3c8_tack,e3c9_semicolon,e3c10_hisq',
  s1e04: 'e4c1_half,e4c2_line,e4c3_sister,e4c4_kaylee,e4c5_mahler,e4c6_lincoln,e4c7_teo,e4c8_isaiah,e4c9_numbers,e4c10_hisq',
  s1e05: 'e5c1_lineup,e5c2_owen,e5c3_hour,e5c4_colin,e5c5_stay,e5c6_isaiah,e5c7_call,e5c8_statement,e5c9_record',
  s1e06: 'e6c2_icu,e6c3_julie,e6c5_notebook,e6c6_sweatshirt,e6c7_official,e6c8_voicemail,e6c9_nora,e6c10_graham,e6c11_joke,e6c12_jacket',
  s1e07: 'e7c1_page,e7c2_strickland,e7c3_names,e7c4_tanner,e7c5_fight,e7c6_drew,e7c7_tack,e7c8_hannah,e7c9_statement',
  s1e08: 'e8c1_post,e8c2_ledger,e8c3_cole,e8c4_tack,e8c5_barn,e8c6_saturday,e8c7_inside,e8c8_brick,e8c9_hour',
  s1e09: 'e9c1_nine,e9c2_vets,e9c3_cole,e9c4_sully,e9c5_den,e9c6_stairs,e9c7_otr,e9c8_dani,e9c9_card',
  s1e10: 'e10c1_tack,e10c2_owen,e10c3_nikon,e10c4_offer,e10c5_connor,e10c6_tell,e10c7_true,e10c8_ask,e10c9_jim,e10c10_nora,e10c11_watch',
  s2e01: 'e1c1_plans,e1c2_june,e1c3_speech,e1c4_unanswered,e1c5_sully,e1c6_clinic,e1c7_hannah,e1c8_immy,e1c9_secondno,e1c10_porch',
  s2e02: 'e2c1_colin,e2c2_chapter,e2c3_draft,e2c4_counsel,e2c5_oslo,e2c6_tanner,e2c7_brick,e2c8_truth,e2c9_nora,e2c10_letter,e2c11_three',
  s2e03: 'e3c1_name,e3c2_okay,e3c3_sit,e3c4_tack,e3c5_crack,e3c6_tell,e3c7_yet,e3c8_elevator,e3c9_reply',
  s2e04: 'e4c1_doors,e4c2_wholeft,e4c3_card,e4c4_immy,e4c5_show,e4c5_tree,e4c6_paper,e4c7_which,e4c8_reply,e4c9_denny,e4c10_invite,e4c11_board',
  s2e05: 'e5c1_envelope,e5c2_table,e5c2_bench,e5c3_list,e5c4_close,e5c5_statement,e5c6_nothing,e5c7_pushback,e5c8_line,e5c9_reyes,e5c10_camry,e5c11_nora',
  s2e06: 'e6c1_vote,e6c2_orange,e6c3_pew,e6c4_peace,e6c5_1979,e6c6_jewelry,e6c7_night,e6c8_door,e6c8_head,e6c9_card',
  s2e07: 'e7c2_ink,e7c1_asks,e7c3_justnow,e7c4_sully,e7c5_nye,e7c6_twelve,e7c6_lids,e7c7_central,e7c8_envelope,e7c9_throat,e7c10_curb,e7c11_clasp',
  s2e08: 'e8c1_ask,e8c2_nine,e8c3_teach,e8c4_five,e8c5_last,e8c6_file,e8c7_owen,e8c8_head,e8c9_purvis,e8c10_last',
  s3e01: 'e1c1_hands,e1c2_three,e1c3_smolensk,e1c4_stood,e1c5_report,e1c6_entered,e1c7_daylight,e1c8_regular,e1c9_mine,e1c10_wednesday,e1c11_form,e1c12_after,e1c13_record',
  s3e02: 'e2c1_eighth,e2c2_gonnabe,e2c3_catch,e2c4_after,e2c5_minute,e2c6_quiz,e2c7_dusk,e2c8_brothers,e2c9_second,e2c10_pace,e2c11_dani,e2c12_different,e2c13_weekend',
  s3e03: 'e3c1_server,e3c2_smolensk,e3c3_immy,e3c4_twice,e3c5_rules,e3c6_dawn,e3c7_backway,e3c8_telldani,e3c9_herminute,e3c10_filing,e3c11_after,e3c12_slydog,e3c13_file,e3c14_saturday',
  s3e04: 'e4c1_room,e4c2_look,e4c3_word,e4c4_who,e4c5_mondays,e4c6_witness,e4c7_likes,e4c8_where,e4c9_silence,e4c10_binder,e4c11_edit,e4c12_tenth,e4c13_212',
  s3e05: 'e5c1_inch,e5c2_jordan,e5c3_sure,e5c4_crux,e5c5_lastword,e5c6_entered,e5c7_typed,e5c8_ring,e5c9_often,e5c10_court,e5c11_mister,e5c12_book,e5c13_good_night,e5c14_told',
  s3e06: 'e6c1_hymnal,e6c2_father,e6c3_bullpen,e6c4_plates,e6c5_rick,e6c6_field,e6c7_still,e6c8_owen,e6c9_ruling,e6c10_checking,e6c11_line,e6c12_where,e6c13_pitch,e6c14_bit',
  s3e07: 'e7c1_bench,e7c2_desksaid,e7c3_naptold,e7c4_plain,e7c5_one,e7c6_colin,e7c7_venue,e7c8_roses,e7c9_heart,e7c10_duet,e7c11_item,e7c12_head,e7c13_intro',
  s3e08: 'e8c1_pickle,e8c2_midnight,e8c3_tie,e8c4_knot,e8c5_bunker,e8c6_watch,e8c7_livein,e8c8_glad,e8c9_hand,e8c10_cart,e8c11_mitt,e8c12_ily,e8c13_look,e8c14_three',
  s3e09: 'e9c1_knuckle,e9c2_tack,e9c3_strickfile,e9c4_rulefour,e9c5_formspring,e9c6_isaiah,e9c7_jimmoney,e9c8_letter,e9c9_hall,e9c10_nora,e9c11_announce,e9c12_whatdo,e9c13_martinsville,e9c14_crack',
  s3e10: 'e10c1_hannah,e10c2_daniReply,e10c3_slip,e10c4_ruthCard,e10c5_nothing,e10c6_tackDoor,e10c7_sidewalk,e10c8_isaiah,e10c9_krhoWalk,e10c10_deskOpen,e10c11_easter,e10c12_intro,e10c13_gift,e10c14_afterHug',
  s4e01: 's4e1c1_hook,s4e1c2_charter,s4e1c3_window,s4e1c4_lunch,s4e1c5_program,s4e1c6_formspring,s4e1c7_invite,s4e1c8_deskName,s4e1c9_longWay,s4e1c10_wisconsin,s4e1c11_maam,s4e1c12_cornhole,s4e1c13_vol1',
  s4e02: 's4e2c1_report,s4e2c2_door,s4e2c3_whos,s4e2c4_sully,s4e2c5_shayna,s4e2c6_tuesday,s4e2c7_cart,s4e2c8_far,s4e2c9_reid,s4e2c10_stop,s4e2c11_reply,s4e2c12_vol1,s4e2c13_after,s4e2c14_text',
  s4e03: 's4e3c1_first,s4e3c2_brick,s4e3c3_often,s4e3c4_here,s4e3c5_reid,s4e3c6_vol1,s4e3c7_know,s4e3c8_hurt,s4e3c9_stay,s4e3c10_dance,s4e3c11_sweatshirt,s4e3c12_hug,s4e3c13_night,s4e3c14_coverage',
  s4e04: 's4e4c1_steps,s4e4c2_refusal,s4e4c3_follow,s4e4c4_text,s4e4c5_friends,s4e4c6_porch,s4e4c7_glad,s4e4c8_laugh,s4e4c9_coffee,s4e4c10_reid,s4e4c11_lastline,s4e4c12_desk,s4e4c13_call',
  s4e05: 's4e5c1_dani,s4e5c2_lie,s4e5c3_nov14,s4e5c4_night,s4e5c5_denny,s4e5c6_statement,s4e5c7_ellen,s4e5c8_butler,s4e5c9_ask,s4e5c10_hymn,s4e5c11_towel,s4e5c12_mamaw,s4e5c13_good',
  s4e06: 's4e6c1_stand,s4e6c2_cliche,s4e6c3_yes,s4e6c4_owen,s4e6c6_accounting,s4e6c7_order,s4e6c8_toast,s4e6c9_restroom,s4e6c10_fun,s4e6c11_file,s4e6c12_door,s4e6c13_binder',
  s4e07: 's4e7c1_tie,s4e7c2_primary,s4e7c3_pohl,s4e7c4_lindsay,s4e7c5_night,s4e7c6_love,s4e7c7_call,s4e7c8_text,s4e7c9_backdoor,s4e7c10_turn,s4e7c11_sister,s4e7c12_door,s4e7c13_lot,s4e7c14_wait',
  s4e08: 's4e8c1_first,s4e8c2_hand,s4e8c3_look,s4e8c4_coffee,s4e8c5_almost,s4e8c6_formspring,s4e8c7_go,s4e8c8_fountain,s4e8c9_piperq,s4e8c10_tried,s4e8c11_orders,s4e8c12_line,s4e8c13_brotherk,s4e8c14_immy',
  s4e09: 's4e9c1_rule,s4e9c2_somebody,s4e9c3_porch,s4e9c4_photo,s4e9c5_chosewell,s4e9c6_toast,s4e9c7_trade,s4e9c8_exit,s4e9c9_door,s4e9c10_leave,s4e9c11_circle,s4e9c12_risk,s4e9c13_yell,s4e9c14_gotell',
  s4e10: 's4e10c1_first,s4e10c2_tried,s4e10c3_lie,s4e10c4_shout,s4e10c5_lindsay,s4e10c6_hannah,s4e10c7_tell,s4e10c8_believe,s4e10c9_face,s4e10c10_nap,s4e10c11_rain,s4e10c12_gate,s4e10c13_kiss',
  s4e11: 's4e11c1_bench,s4e11c2_noted,s4e11c3_truth,s4e11c4_stairs,s4e11c5_reid,s4e11c6_rush,s4e11c7_lamp,s4e11c8_fence,s4e11c9_tray,s4e11c10_bait,s4e11c11_ruling,s4e11c12_tack,s4e11c13_roof',
  s4e12: 's4e12c1_declined,s4e12c2_postcard,s4e12c3_leave,s4e12c4_line,s4e12c5_bench,s4e12c6_fourth,s4e12c7_cant,s4e12c8_friday,s4e12c9_lindsay,s4e12c10_reid,s4e12c11_key,s4e12c12_vol1,s4e12c13_first,s4e12c14_answer',
  s5e01: 's5e01c1_morning,s5e01c2_tack,s5e01c3_declined,s5e01c4_cover,s5e01c5_opening,s5e01c6_timetable,s5e01c7_reid,s5e01c8_alone,s5e01c9_first,s5e01c10_nora,s5e01c11_tellhannah,s5e01c12_terms',
  s5e02: 's5e02c1_walt,s5e02c2_hundred,s5e02c3_isaiah,s5e02c4_sully,s5e02c5_where,s5e02c6_formspring,s5e02c7_truth,s5e02c8_curfew,s5e02c9_weekend,s5e02c10_stand,s5e02c11_roof,s5e02c12_speedway',
  s5e03: 's5e03c1_step,s5e03c2_ask,s5e03c3_hers,s5e03c4_kelsey,s5e03c5_north,s5e03c6_pack,s5e03c7_rhett,s5e03c8_surge,s5e03c9_building,s5e03c10_cheer,s5e03c11_rounds,s5e03c12_after,s5e03c13_first',
  s5e04: 's5e04c1_note,s5e04c2_wallpaper,s5e04c3_lobby,s5e04c4_window,s5e04c5_line,s5e04c6_toast,s5e04c7_chicago,s5e04c8_fourth,s5e04c9_april,s5e04c10_teddy,s5e04c11_finale,s5e04c12_looks,s5e04c13_mail,s5e04c14_driveway',
  s5e05: 's5e05c1_decision,s5e05c2_kaylee,s5e05c3_truth,s5e05c4_key,s5e05c5_top,s5e05c6_breath,s5e05c7_dance,s5e05c8_storm,s5e05c9_heart,s5e05c10_landing,s5e05c11_buckets,s5e05c12_laps,s5e05c13_line',
  s5e06: 's5e06c1_found,s5e06c2_timing,s5e06c3_watch,s5e06c4_isaiah,s5e06c5_quiet,s5e06c6_stand,s5e06c7_before,s5e06c8_hands,s5e06c9_after,s5e06c10_sunday,s5e06c11_gate,s5e06c12_hannah',
  s5e07: 's5e07c1_corrections,s5e07c2_column,s5e07c3_wins,s5e07c4_bloomington,s5e07c5_sunday,s5e07c6_six,s5e07c7_goodbye,s5e07c8_note,s5e07c9_julie,s5e07c10_ink,s5e07c11_kerb,s5e07c12_drawer,s5e07c13_untag,s5e07c14_hand',
  s6e01: 's6e01c1_steps,s6e01c2_ladder,s6e01c3_customary,s6e01c4_twohundred,s6e01c5_owen,s6e01c6_defense,s6e01c7_twist,s6e01c8_truepart,s6e01c9_morning,s6e01c10_maggie,s6e01c11_errand,s6e01c12_ask,s6e01c13_after',
  s6e02: 's6e02c1_careful,s6e02c2_dani,s6e02c3_steps,s6e02c4_customary,s6e02c5_margin,s6e02c6_door,s6e02c7_three,s6e02c8_piper,s6e02c9_owen,s6e02c10_binder,s6e02c11_story,s6e02c12_natalie,s6e02c13_kiss',
  s6e03: 's6e03c1_stretch,s6e03c2_door,s6e03c3_morning,s6e03c4_booth,s6e03c5_l,s6e03c6_walk,s6e03c7_call,s6e03c8_leave,s6e03c9_first,s6e03c10_reply,s6e03c11_stop,s6e03c12_kasia',
  s6e04: 's6e04c1_nail,s6e04c2_gift,s6e04c3_sayit,s6e04c4_mother,s6e04c5_kelley,s6e04c6_plate,s6e04c7_bailey,s6e04c8_bigman,s6e04c9_kasia,s6e04c10_ask,s6e04c11_fifth,s6e04c12_askme,s6e04c13_card',
  s6e05: 's6e05c1_icequeen,s6e05c2_hayes,s6e05c3_shoulder,s6e05c4_dryline,s6e05c5_counted,s6e05c6_toast,s6e05c7_griffy,s6e05c8_stair,s6e05c9_seat,s6e05c10_zuck,s6e05c11_huh,s6e05c12_warning,s6e05c13_second',
  s6e06: 's6e06c1_gameline,s6e06c2_caution,s6e06c3_roomtrue,s6e06c4_slept,s6e06c5_tack,s6e06c6_waiting,s6e06c7_groups,s6e06c8_retold,s6e06c9_after,s6e06c10_basement,s6e06c11_stop,s6e06c12_lot,s6e06c13_eye',
  s6e07: 's6e07c1_ask,s6e07c2_firstsong,s6e07c3_dance,s6e07c4_teach,s6e07c5_overlook,s6e07c6_others,s6e07c7_fear,s6e07c8_kasia,s6e07c9_immy,s6e07c10_miners,s6e07c11_house,s6e07c12_thinking,s6e07c13_thanked',
  s6e08: 's6e08c1_living,s6e08c2_leave,s6e08c3_sure,s6e08c4_mm,s6e08c5_busy,s6e08c6_sean,s6e08c7_absent,s6e08c8_immy,s6e08c9_fault,s6e08c10_keep,s6e08c11_yes,s6e08c12_promise,s6e08c14_piper',
  s6e09: 's6e09c1_official,s6e09c2_forward,s6e09c3_hannah,s6e09c4_secondhand,s6e09c5_second,s6e09c6_calendar,s6e09c7_twentythird,s6e09c8_stat,s6e09c9_happy,s6e09c10_answer,s6e09c11_nora,s6e09c12_mick,s6e09c13_plate',
  s6e10: 's6e10c1_speaknow,s6e10c2_telling,s6e10c3_badnight,s6e10c4_storm,s6e10c5_costume,s6e10c6_pushback,s6e10c7_eighteen,s6e10c8_daisy,s6e10c9_pitcrew,s6e10c10_library,s6e10c11_once,s6e10c12_second,s6e10c13_waiting',
  s6e11: 's6e11c1_status,s6e11c2_curb,s6e11c3_girl,s6e11c4_stupid,s6e11c5_after,s6e11c6_bet,s6e11c7_young,s6e11c8_badyear,s6e11c9_basement,s6e11c10_two,s6e11c11_dinner,s6e11c12_dinner,s6e11c13_ellen',
  s6e12: 's6e12c1_door,s6e12c2_piper,s6e12c3_line,s6e12c4_verdict,s6e12c5_best,s6e12c6_sendoff,s6e12c7_mild,s6e12c8_porch,s6e12c9_joke,s6e12c10_wait,s6e12c11_one,s6e12c12_door,s6e12c13_tell,s6e12c14_call',
  s6e13: 's6e13c1_serious,s6e13c2_wet,s6e13c3_sober,s6e13c4_again,s6e13c5_nothere,s6e13c6_rung,s6e13c7_first,s6e13c8_go,s6e13c9_north,s6e13c10_card,s6e13c11_tack,s6e13c12_exit,s6e13c13_hearing,s6e13c14_drive'
};
// Earlier episodes written ahead of the player (no save yet): their first-listed options stand in (see --provisional).
// A provisional episode's stand-in is the first VISIBLE option of each choice (an option-0 gated off by its cond is skipped, as a player would).
const FIRST_VISIBLE = '\u0000first-visible';
const PROVISIONAL_PRIOR = { s5e04: ['s5e03'], s5e05: ['s5e04'], s5e06: ['s5e05'], s5e07: ['s5e06'], s6e02: ['s6e01'] };
const SIMS = +(pos[2] || 400);
const loadEp = f => { let e; vm.runInNewContext(fs.readFileSync(f, 'utf8'), { CC: { registerEpisode: x => e = x } }); return e; };
const EP = loadEp(file);
if (!EP) { console.log('FAIL: no registerEpisode'); process.exit(1); }
const CANON_ONLY = opts.includes('--canon-only') || (!opts.includes('--random-too') && ((EP.season ?? 1) * 1000 + (EP.number ?? 0)) >= 1006);
const MAJOR = new Set((pos[1] && pos[1] !== '-' ? pos[1] : (DEFAULT_MAJORS[EP.id] || '')).split(',').filter(Boolean));
/* ---------- earlier episodes (cross-episode continuity) ---------- */
const PRIOR = [];
if (!opts.includes('--no-prior')) {
  const dir = path.dirname(file); let man = [];
  try { vm.runInNewContext(fs.readFileSync(path.join(dir, 'manifest.js'), 'utf8'), { CC: { manifest: l => man = l } }); } catch (e) { }
  const key = e => (e.season ?? 1) * 1000 + (e.number ?? 0);
  for (const m of man.filter(m => !m.hidden && m.id !== EP.id && key(m) < key(EP)).sort((a, b) => key(a) - key(b))) {
    const f = path.join(dir, m.file || m.id + '.js');
    if (!fs.existsSync(f)) { console.log('NOTE: earlier episode file missing: ' + f); continue; }
    const pe = loadEp(f); if (pe) PRIOR.push(pe);
  }
}
const S = EP.scenes, ids = Object.keys(S);
const errs = [], warns = [];
const E = m => errs.push(m), W = m => warns.push(m);

/* ---------- static walk ---------- */
const exprs = [], targets = [], choiceIds = {}, phoneIds = new Set(), flagsSet = new Set(), flagsRead = new Set(), choseRefs = [];
function scanText(t, where) { String(t || '').replace(/\{\{([\s\S]+?)\}\}/g, (m, e) => (exprs.push([e, where + ' {{}}']), m)); }
function scanFx(fx, where) { if (!fx) return; for (const k of Object.keys(fx.flag || {})) flagsSet.add(k); if (fx.log) scanText(fx.log, where); }
function scan(arr, sid, path) {
  (arr || []).forEach((b, i) => {
    const w = `${sid}[${path}${i}]`;
    if (!b || !b.t) { E(`${w}: block without t`); return; }
    if (['p', 'beat', 'card'].includes(b.t)) scanText(b.text, w);
    else if (b.t === 'goto') targets.push([b.scene, w + ' goto']);
    else if (b.t === 'set') scanFx(b.fx, w);
    else if (b.t === 'if') { exprs.push([b.cond, w + ' if']); scan(b.then, sid, path + i + '.then.'); scan(b.else, sid, path + i + '.else.'); }
    else if (b.t === 'phone') {
      if (b.thread) phoneIds.add(b.thread); if (b.owner) phoneIds.add(b.owner);
      (b.items || []).forEach(it => { if (it.from) phoneIds.add(it.from); scanText(it.text, w); });
    }
    else if (b.t === 'choice') {
      if (!b.id) E(`${w}: choice without id`);
      (choiceIds[b.id] = choiceIds[b.id] || []).push({ sid, w, n: (b.options || []).length, opts: b.options || [] });
      if (b.style === 'phone' && b.thread) phoneIds.add(b.thread);
      if (!(b.options || []).length) E(`${w}: choice ${b.id} has no options`);
      if ((b.options || []).every(o => o.cond)) W(`${w}: every option of ${b.id} is conditional (choice may be skipped)`);
      (b.options || []).forEach((o, k) => {
        const ow = `${w} ${b.id}#${k}`;
        if (o.cond) exprs.push([o.cond, ow + ' cond']);
        if (o.goto) targets.push([o.goto, ow + ' goto']);
        if (o.then) targets.push([o.then, ow + ' then']);
        if (o.goto && (o.blocks || o.then)) W(`${ow}: goto set, so blocks/then are ignored by the engine`);
        scanText(o.text, ow); scanFx(o.fx, ow); scan(o.blocks, sid, path + i + '.o' + k + '.');
      });
    }
    else if (b.t === 'end') { }
    else W(`${w}: unknown block type ${b.t}`);
  });
}
for (const id of ids) { const sc = S[id]; if (sc.next) targets.push([sc.next, id + ' next']); scan(sc.blocks, id, ''); }
if (!S[EP.start]) E(`start scene ${EP.start} missing`);
for (const [t, w] of targets) if (!S[t]) E(`${w}: target "${t}" does not exist`);
// what earlier episodes contribute: choice ids (chose() reads the whole save history), flags, and castIntro'd cast
// (the engine copies castIntro entries into the save's cast; phone-only ids of earlier episodes are NOT carried).
const priorChoices = {}, priorFlags = new Set(), priorCast = {};
for (const pe of PRIOR) {
  const pc = {}; const sc = (arr, sid) => (arr || []).forEach(b => { if (!b) return;
    if (b.t === 'set' && b.fx) Object.keys(b.fx.flag || {}).forEach(k => priorFlags.add(k));
    if (b.t === 'if') { sc(b.then, sid); sc(b.else, sid); }
    if (b.t === 'choice') { (pc[b.id] = pc[b.id] || []).push({ sid, n: (b.options || []).length, opts: b.options || [] }); (b.options || []).forEach(o => { if (o.fx) Object.keys(o.fx.flag || {}).forEach(k => priorFlags.add(k)); sc(o.blocks, sid); }); } });
  for (const [id, scn] of Object.entries(pe.scenes)) sc(scn.blocks, id);
  for (const [k, v] of Object.entries(pc)) priorChoices[k] = (priorChoices[k] || []).concat(v);
  for (const c of pe.castIntro || []) priorCast[c] = (pe.cast && pe.cast[c]) || { name: c };
  for (const [c, v] of Object.entries(pe.cast || {})) if (priorCast[c]) priorCast[c] = Object.assign({}, priorCast[c], v);
}

(EP.previously || []).forEach((x, i) => { if (x && typeof x === 'object') exprs.push([x.cond, `previously[${i}] cond`]); });
// expressions compile
const SAFE = new Set(['Math', 'Number', 'String', 'Boolean', 'Array', 'Object', 'JSON', 'parseInt', 'parseFloat', 'isNaN', 'undefined', 'NaN', 'Infinity']);
const fnCache = new Map();
function compile(expr) { let fn = fnCache.get(expr); if (!fn) { fn = new Function('__sc', 'with(__sc){ return (' + expr + '\n); }'); fnCache.set(expr, fn); } return fn; }
for (const [e, w] of exprs) {
  try { compile(String(e)); } catch (x) { E(`${w}: expression does not compile: ${e} (${x.message})`); continue; }
  String(e).replace(/chose\(\s*['"]([^'"]+)['"]\s*(?:,\s*([^)]+))?\)/g, (m, id, arg) => (choseRefs.push([id, arg, w]), m));
  String(e).replace(/has\(\s*['"]([^'"]+)['"]\s*\)/g, (m, f) => (flagsRead.add(f), m));
  String(e).replace(/\b(?:f|flag)\.([A-Za-z_$][\w$]*)/g, (m, f) => (flagsRead.add(f), m));
  String(e).replace(/\b(?:f|flag)\[['"]([^'"]+)['"]\]/g, (m, f) => (flagsRead.add(f), m));
}
for (const [id, arg, w] of choseRefs) {
  const c = choiceIds[id] || priorChoices[id]; if (!c) { E(`${w}: chose('${id}') references a choice that does not exist (this or an earlier episode)`); continue; }
  if (arg !== undefined) {
    const a = arg.trim();
    if (/^\d+$/.test(a)) { if (!c.some(x => +a < x.n)) E(`${w}: chose('${id}', ${a}) option index out of range`); }
    else { const s = a.replace(/^['"]|['"]$/g, '').toLowerCase(); if (!c.some(x => x.opts.some(o => String(o.text || '').toLowerCase() === s || String(o.tag || '').toLowerCase() === s))) E(`${w}: chose('${id}', ${a}) matches no option text/tag`); }
  }
}
for (const f of flagsRead) if (!flagsSet.has(f) && !priorFlags.has(f)) W(`flag "${f}" is read but never set in this or an earlier episode`);
for (const id of Object.keys(choiceIds)) if (priorChoices[id]) W(`choice id ${id} also exists in an earlier episode (chose() reads the latest row)`);
// choice id uniqueness: unique within a scene; same id across scenes allowed only if those scenes are never on the same path (checked in sims)
for (const [cid, arr] of Object.entries(choiceIds)) { const bySc = {}; for (const x of arr) bySc[x.sid] = (bySc[x.sid] || 0) + 1; for (const [sid, n] of Object.entries(bySc)) if (n > 1) E(`choice id ${cid} used ${n}x in scene ${sid}`); }
// phone names
const cast = Object.assign({}, priorCast, EP.cast || {});
for (const p of phoneIds) if (!cast[p] || !cast[p].name) E(`phone id "${p}" has no cast name`);
for (const c of EP.castIntro || []) if (!cast[c] || !cast[c].name) E(`castIntro "${c}" has no cast entry`);
for (const id of ids) if (S[id].pov && S[id].pov !== 'ensemble' && !(cast[S[id].pov] && cast[S[id].pov].name)) E(`${id}: pov "${S[id].pov}" has no cast name`);

// reachability (static graph)
const graph = {};
function exitsOf(arr, acc) { // returns true if control can fall off the end of arr
  for (const b of arr || []) {
    if (b.t === 'goto') { acc.t.add(b.scene); return false; }
    if (b.t === 'end') { acc.end = true; return false; }
    if (b.t === 'if') { const a = exitsOf(b.then, acc), c = b.else ? exitsOf(b.else, acc) : true; if (!a && !c) return false; continue; }
    if (b.t === 'choice') {
      let cont = false;
      for (const o of b.options || []) {
        if (o.goto) { acc.t.add(o.goto); continue; }
        const falls = o.blocks && o.blocks.length ? exitsOf(o.blocks, acc) : true;
        if (falls) { if (o.then) acc.t.add(o.then); else cont = true; }
      }
      if (!cont) return false;
    }
  }
  return true;
}
for (const id of ids) {
  const acc = { t: new Set(), end: false };
  if (exitsOf(S[id].blocks, acc)) { if (S[id].next) acc.t.add(S[id].next); else { acc.end = true; acc.implicitEnd = true; } }
  graph[id] = acc;
  if (acc.implicitEnd) E(`${id}: control falls off the end with no next and no end block`);
}
const seen = new Set([EP.start]), q = [EP.start];
while (q.length) { const id = q.shift(); for (const t of (graph[id] ? graph[id].t : [])) if (S[t] && !seen.has(t)) { seen.add(t); q.push(t); } }
for (const id of ids) if (!seen.has(id)) E(`scene ${id} unreachable from start`);
// every scene can reach an end
const canEnd = new Set(ids.filter(i => graph[i].end)); let grew = true;
while (grew) { grew = false; for (const i of ids) if (!canEnd.has(i) && [...graph[i].t].some(t => canEnd.has(t))) { canEnd.add(i); grew = true; } }
for (const i of ids) if (!canEnd.has(i)) E(`scene ${i} can never reach an end block`);

/* ---------- simulation ---------- */
const words = t => (String(t || '').replace(/\{\{[\s\S]+?\}\}/g, 'X').replace(/[*_]/g, '').match(/[A-Za-z0-9’'][A-Za-z0-9’'.,-]*/g) || []).length;
function makeState() { return { stats: {}, flags: {}, history: [] }; }
function scope(st) {
  const statP = new Proxy(st.stats, { get: (o, k) => typeof k !== 'string' ? undefined : (k in o ? o[k] : 0) });
  const chose = (id, opt) => { const rows = st.history.filter(h => h.choiceId === id); if (!rows.length) return false; if (opt === undefined) return true; const h = rows[rows.length - 1]; if (typeof opt === 'number') return h.option === opt; const o = String(opt).toLowerCase(); return String(h.text || '').toLowerCase() === o || String(h.tag || '').toLowerCase() === o; };
  const b = { stat: statP, s: statP, flag: st.flags, f: st.flags, has: n => !!st.flags[n], chose };
  return new Proxy({}, { has: (o, k) => typeof k === 'string' && !SAFE.has(k), get: (o, k) => typeof k !== 'string' ? undefined : (k in b ? b[k] : undefined) });
}
const evalCond = (st, c) => { if (c === undefined || c === null || c === '') return true; try { return !!compile(String(c))(scope(st)); } catch (e) { return false; } };
function applyFx(st, fx) { if (!fx) return; for (const [k, v] of Object.entries(fx.stat || {})) st.stats[k] = (+st.stats[k] || 0) + (+v || 0); for (const [k, v] of Object.entries(fx.setStat || {})) st.stats[k] = +v || 0; for (const [k, v] of Object.entries(fx.flag || {})) st.flags[k] = JSON.parse(JSON.stringify(v)); }
function simulate(forced, rng, st0, ep) {
  ep = ep || EP; const S = ep.scenes;
  const st = st0 || makeState(); const run = { scenes: [], choices: [], words: 0, ended: false, err: null, st };
  let scene = ep.start, steps = 0;
  outer: while (scene) {
    if (!S[scene]) { run.err = 'missing scene ' + scene; break; }
    if (run.scenes.includes(scene)) { run.err = 'scene revisited (loop?): ' + scene; break; }
    run.scenes.push(scene);
    const stack = [{ arr: S[scene].blocks || [], i: 0, then: null }];
    while (stack.length) {
      if (++steps > 100000) { run.err = 'step cap'; break outer; }
      const fr = stack[stack.length - 1];
      if (fr.i >= fr.arr.length) { stack.pop(); if (fr.then) { scene = fr.then; continue outer; } continue; }
      const b = fr.arr[fr.i++];
      switch (b.t) {
        case 'p': case 'beat': case 'card': run.words += words(b.text); break;
        case 'set': applyFx(st, b.fx); break;
        case 'if': { const br = evalCond(st, b.cond) ? b.then : b.else; if (br && br.length) stack.push({ arr: br, i: 0, then: null }); break; }
        case 'phone': (b.items || []).forEach(it => run.words += words(it.text)); break;
        case 'goto': scene = b.scene; continue outer;
        case 'end': run.ended = true; scene = null; continue outer;
        case 'choice': {
          const vis = (b.options || []).map((o, k) => ({ o, k })).filter(x => evalCond(st, x.o.cond));
          if (!vis.length) break;
          let pick;
          const fv = forced[b.id];
          if (fv !== undefined) { pick = fv === FIRST_VISIBLE ? vis[0] : typeof fv === 'number' ? vis.find(x => x.k === fv) : vis.find(x => String(x.o.tag || '').toLowerCase() === String(fv).toLowerCase());
            if (!pick) { run.err = `forced option ${b.id}#${fv} not visible`; run.forcedHidden = true; break outer; } }
          else pick = vis[Math.floor(rng() * vis.length)];
          if (run.choices.some(c => c.id === b.id)) run.err = run.err || `choice id ${b.id} encountered twice on one path`;
          run.choices.push({ id: b.id, k: pick.k, scene, major: MAJOR.has(b.id) });
          run.words += words(b.prompt) + words(pick.o.text);
          st.history.push({ ep: ep.id, choiceId: b.id, option: pick.k, text: pick.o.text, tag: pick.o.tag || null });
          applyFx(st, pick.o.fx);
          if (pick.o.goto) { scene = pick.o.goto; continue outer; }
          if (pick.o.blocks && pick.o.blocks.length) { stack.push({ arr: pick.o.blocks, i: 0, then: pick.o.then || null }); break; }
          if (pick.o.then) { scene = pick.o.then; continue outer; }
          break;
        }
      }
    }
    // fell off the scene
    if (S[scene] && S[scene].next) { scene = S[scene].next; continue; }
    run.ended = true; run.implicit = true; scene = null;
  }
  return run;
}
let seed = 12345; const rng = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
// canon save (forces earlier episodes' choices by tag)
// One save file per earlier episode (room/story/save_after_<id>.md), or --save=a.md,b.md. Two line formats:
//   "- c06_guesses Concede: ..."                        (E1 style: forced by tag)
//   "- `e2c9_rule4` (lot_game) option 1 [Accept]: ..."   (E2 style: forced by option index)
// Canon mode needs a save for EVERY earlier episode; choices are forced in all of them.
let canon = null; const canonFiles = [];
if (PRIOR.length) {
  const given = optVal('save') ? optVal('save').split(',') : null;
  // PROVISIONAL (DECISIONS "PROCESS: PRE-AUDIT DRAFTING"): an earlier episode the player has not played yet has no save; with
  // --provisional=<id>[,...] (or PROVISIONAL_PRIOR below) its path is the FIRST-LISTED option of every choice in it, until its save exists.
  const provIds = new Set((optVal('provisional') ? optVal('provisional').split(',') : PROVISIONAL_PRIOR[EP.id] || []).filter(id => PRIOR.some(pe => pe.id === id) && !fs.existsSync(path.join(__dirname, '../story/save_after_' + id + '.md'))));
  const files = given || PRIOR.filter(pe => !provIds.has(pe.id)).map(pe => path.join(__dirname, '../story/save_after_' + pe.id + '.md'));
  if (files.every(f => fs.existsSync(f))) {
    canon = {};
    for (const pe of PRIOR.filter(pe => provIds.has(pe.id))) { canonFiles.push(pe.id + ' PROVISIONAL (first-listed)'); (function fl(arr) { for (const b of arr || []) { if (!b) continue; if (b.t === 'if') { fl(b.then); fl(b.else); } if (b.t === 'choice') { canon[b.id] = FIRST_VISIBLE; (b.options || []).forEach(o => fl(o.blocks)); } } })([].concat(...Object.values(pe.scenes).map(x => x.blocks || []))); }
    const known = new Set(Object.keys(priorChoices));
    for (const sf of files) {
      const txt = fs.readFileSync(sf, 'utf8'); canonFiles.push(path.basename(sf));
      for (const m of txt.matchAll(/^- `(\w+)` \([^)]*\) option (\d+)/gm)) canon[m[1]] = +m[2];
      for (const m of txt.matchAll(/^- ([a-z]\w*) ([^:\n]+?):/gm)) if (known.has(m[1]) && canon[m[1]] === undefined) canon[m[1]] = m[2].trim();
    }
  } else (CANON_ONLY ? E : W)('canon save mode off: missing ' + files.filter(f => !fs.existsSync(f)).join(', '));
}
function priorState(forcedPrior) {
  const st = makeState();
  for (const pe of PRIOR) {
    const r = simulate(forcedPrior || {}, rng, st, pe);
    if (r.err) return { err: pe.id + ': ' + r.err };
    st.history.push({ ep: pe.id, ended: true });
  }
  return { st };
}
// forks: choices whose options go to different scenes
const forks = [];
for (const [cid, arr] of Object.entries(choiceIds)) {
  const x = arr[0]; const dest = new Set(x.opts.map(o => o.goto || o.then || '(stay)'));
  if (dest.size > 1) forks.push({ id: cid, n: x.n });
}
// flag-driven forks: a choice whose options set different values of a flag that an `if` reads to pick a goto
// (e.g. e3c3_warsaw sets f.warsaw; tailgate_kyle later branches on it to ray_dock / two_days)
const routeFlags = new Set();
(function rf(arr) { for (const b of arr || []) {
  if (b.t === 'if') { const g = x => (x || []).some(c => c && c.t === 'goto'); if (g(b.then) || g(b.else)) String(b.cond).replace(/\b(?:f|flag)\.([A-Za-z_$][\w$]*)|has\(\s*['"]([^'"]+)['"]\s*\)|\b(?:f|flag)\[['"]([^'"]+)['"]\]/g, (m, a, c, d) => (routeFlags.add(a || c || d), m)); rf(b.then); rf(b.else); }
  if (b.t === 'choice') (b.options || []).forEach(o => rf(o.blocks)); } })([].concat(...ids.map(i => S[i].blocks || [])));
for (const [cid, arr] of Object.entries(choiceIds)) {
  if (forks.some(f => f.id === cid)) continue; const x = arr[0];
  for (const fl of routeFlags) { const vals = new Set(x.opts.map(o => JSON.stringify(((o.fx || {}).flag || {})[fl]))); if (vals.size > 1) { forks.push({ id: cid, n: x.n, flag: fl }); break; } }
}
for (const cid of (optVal('fork') || '').split(',').filter(Boolean)) {
  if (!choiceIds[cid]) { E(`--fork=${cid}: no such choice in this episode`); continue; }
  if (!forks.some(f => f.id === cid)) forks.push({ id: cid, n: choiceIds[cid][0].n, forced: true });
}
const combos = forks.reduce((acc, f) => acc.flatMap(c => Array.from({ length: f.n }, (_, k) => Object.assign({}, c, { [f.id]: k }))), [{}]);
const report = [];
/* ---------- meter caps (DECISIONS: S1 0-10; S2 romance caroline./dani./hannah. 20, others 15, wes.want +/-8; S3 romance 30, others 20, wes.want +/-12; S4 romance 30, others 25, wes.want +/-20; S5, S6 see capFor) ---------- */
const SEASON = EP.season ?? 1, capHits = new Set();
function capFor(k) {
  if (k === 'wes.asks' || k === 'otr.played') return null; // counts, not meters
  // S3 (season3_bible.md §5.1): more uncapped counts; romance 30 (incl. kelsey.bond/trust), others 20, wes.want +/-12
  // S4 (season4_bible.md §5.1): kelsey.ledger becomes a capped meter (25); romance 30 adds hannah.* and ruthann.bond; others 25;
  // wes.want +/-20; reid.radar stage cap 9.
  if (SEASON >= 4 && ['caroline.paid', 'calls.count', 'backWay', 'pastIt', 'cameBack'].includes(k)) return null;
  if (SEASON === 3 && ['caroline.paid', 'kelsey.ledger', 'calls.count', 'backWay', 'pastIt', 'cameBack'].includes(k)) return null;
  if (k === 'wes.politics') return [-10, 10];
  if (k === 'wes.temperFloor') return [0, 5];
  // S6 (DECISIONS S6 PLANNING Q13, Q15): caroline bond/trust/tension 45, caroline.jealous 40, wes.want +/-35, wes.exposure 40,
  // piper.spark 30, piper.closer 20, hannah.bond/fatherSon/nora.trust/tack.bond/sully.bond/lincoln.bond 35, reid.radar 15,
  // wes.belief +/-10, others 30.
  if (SEASON >= 6 || /^s6/.test(String(EP.id || ''))) {
    if (k === 'wes.belief') return [-10, 10];
    if (k === 'wes.want') return [-35, 35];
    if (k === 'reid.radar') return [-Infinity, 15];
    if (/^caroline\.(bond|tension|trust)$/.test(k)) return [-Infinity, 45];
    if (k === 'caroline.jealous' || k === 'wes.exposure') return [-Infinity, 40];
    if (k === 'piper.spark') return [-Infinity, 30];
    if (k === 'piper.closer') return [-Infinity, 20];
    if (/^(hannah\.bond|fatherSon|nora\.trust|tack\.bond|sully\.bond|lincoln\.bond)$/.test(k)) return [-Infinity, 35];
    return [-Infinity, 30];
  }
  // S5 (season5_bible.md §5.1; DECISIONS S5 Q22): caroline bond/trust/tension 35, caroline.jealous 30, wes.want +/-25,
  // wes.belief +/-10, lincoln/tack/sully/exposure 30, piper.spark 20, piper.closer + immy.spark 10, reid.radar stays 9, others 25.
  if (SEASON >= 5) {
    if (k === 'wes.belief') return [-10, 10];
    if (k === 'wes.want') return [-25, 25];
    if (k === 'reid.radar') return [-Infinity, 9];
    if (/^caroline\.(bond|tension|trust)$/.test(k)) return [-Infinity, 35];
    if (k === 'caroline.jealous') return [-Infinity, 30];
    if (/^(lincoln|tack|sully)\.bond$|^(lincoln|tack|sully|exposure)$|^wes\.exposure$/.test(k)) return [-Infinity, 30];
    if (k === 'piper.spark') return [-Infinity, 20];
    if (k === 'piper.closer' || k === 'immy.spark') return [-Infinity, 10];
  }
  if (k === 'wes.belief') return [-5, 5];
  if (k === 'wes.want') return SEASON >= 4 ? [-20, 20] : SEASON >= 3 ? [-12, 12] : SEASON >= 2 ? [-8, 8] : [-5, 5];
  if (SEASON >= 4 && k === 'reid.radar') return [-Infinity, 9];
  if (SEASON >= 4 && /^(caroline\.(bond|tension|trust)|dani\.(bond|trust)|hannah\.\w+|kelsey\.(bond|trust)|ruthann\.bond)$/.test(k)) return [-Infinity, 30];
  if (SEASON >= 4) return [-Infinity, 25];
  if (SEASON >= 3 && /^(caroline\.(bond|tension|trust)|dani\.(bond|trust)|hannah\.(bond|line)|kelsey\.(bond|trust))$/.test(k)) return [-Infinity, 30];
  if (SEASON >= 3) return [-Infinity, 20];
  if (/^(caroline|dani|hannah)\./.test(k)) return SEASON >= 2 ? [-Infinity, 20] : [-Infinity, 10];
  return SEASON >= 2 ? [-Infinity, 15] : [-Infinity, 10];
}
const allSceneHits = new Set();
function runPath(label, forced, forcedPrior) {
  const runs = [], recaps = []; let hidden = 0, priorErr = null;
  for (let n = 0; n < SIMS; n++) {
    const p = PRIOR.length ? priorState(forcedPrior) : { st: makeState() };
    if (p.err) { priorErr = p.err; break; }
    const recap = (EP.previously || []).filter(x => typeof x === 'string' || evalCond(p.st, x.cond)).length; recaps.push(recap);
    const r = simulate(forced, rng, p.st);
    for (const [k, v] of Object.entries(p.st.stats || {})) { const m = capFor(k); if (m && (v > m[1] || v < m[0])) capHits.add(`${k}=${v} (range ${m[0]}..${m[1]})`); }
    if (r.forcedHidden) { hidden++; continue; }
    runs.push(r);
  }
  if (priorErr) { E(`${label}: earlier-episode simulation failed: ${priorErr}`); return; }
  if (!runs.length) { W(`${label}: fork option never visible (${hidden} sims)`); return; }
  const bad = runs.filter(r => r.err || !r.ended || r.implicit);
  if (bad.length) E(`path ${label}: ${bad.length}/${runs.length} sims failed: ${bad[0].err || (bad[0].implicit ? 'implicit end (no end block)' : 'did not end')}`);
  runs.forEach(r => r.scenes.forEach(s => allSceneHits.add(s)));
  const ws = runs.map(r => r.words).sort((x, y) => x - y);
  const chIds = [...new Set(runs.flatMap(r => r.choices.map(c => c.id)))];
  const majors = runs.map(r => r.choices.filter(c => c.major).length), totals = runs.map(r => r.choices.length);
  const scenesSeen = [...new Set(runs.map(r => r.scenes.join(' > ')))];
  report.push({ path: label + (hidden ? ` (${hidden} sims skipped: fork option hidden on that save)` : ''), scenes: scenesSeen.join('\n            | '), choices: chIds.map(i => MAJOR.has(i) ? i + '*' : i).join(' '),
    major: `${Math.min(...majors)}-${Math.max(...majors)}`, recap: (EP.previously || []).length ? `${Math.min(...recaps)}-${Math.max(...recaps)}` : '-', total: `${Math.min(...totals)}-${Math.max(...totals)}`,
    words: `min ${ws[0]} / avg ${Math.round(ws.reduce((x, y) => x + y, 0) / ws.length)} / max ${ws[ws.length - 1]}` });
}
const fmtCombo = c => Object.entries(c).map(([k, v]) => `${k}=${v}`).join(' x ') || '(no forks)';
if (!CANON_ONLY || !PRIOR.length) for (const c of combos) runPath(fmtCombo(c) + (PRIOR.length ? ' [random earlier saves]' : ''), c, null);
if (canon) for (const c of combos) runPath(fmtCombo(c) + ' [canon save]', c, canon);
// flag collisions: a flag this episode sets that an earlier episode already set on the canon save (silently overwrites it)
if (canon) { const p = priorState(canon); if (p.st) for (const f of [...flagsSet].sort()) if (Object.prototype.hasOwnProperty.call(p.st.flags, f)) W(`FLAG COLLISION: "${f}" is set in this episode but already set on the canon save (= ${JSON.stringify(p.st.flags[f])}); rename it`); }
for (const c of [...capHits].slice(0, 20)) W(`stat over its season cap after this episode: ${c}`);
for (const id of ids) if (!allSceneHits.has(id)) W(`scene ${id} never visited in simulation`);
let allWords = 0; (function count(arr) { for (const b of arr || []) { if (b.text && b.t !== 'choice') allWords += words(b.text); (b.items || []).forEach(it => allWords += words(it.text)); if (b.t === 'if') { count(b.then); count(b.else); } if (b.t === 'choice') { allWords += words(b.prompt); (b.options || []).forEach(o => { allWords += words(o.text); count(o.blocks); }); } } })([].concat(...ids.map(i => S[i].blocks)));

console.log(`EPISODE ${EP.id} "${EP.title}" — ${ids.length} scenes, ${Object.keys(choiceIds).length} choice ids, ${allWords} words written across all branches`);
console.log(`start=${EP.start}  phone ids: ${[...phoneIds].join(', ')}`);
console.log(`forks: ${forks.map(f => f.id + '(' + f.n + (f.flag ? ', via flag ' + f.flag : '') + (f.forced ? ', via --fork' : '') + ')').join(', ') || 'none'}  earlier episodes: ${PRIOR.map(p => p.id).join(', ') || 'none'}${canon ? '  canon save: ' + Object.keys(canon).length + ' choices from ' + canonFiles.join(' + ') : ''}`);
console.log('\nPATHS (major choices marked *; inline choices sampled ' + SIMS + 'x per path)' + (CANON_ONLY && PRIOR.length ? ' [CANON-ONLY: earlier episodes forced to the canon save]' : ''));
for (const r of report) console.log(`- ${r.path}: major ${r.major}, total choices ${r.total}, recap lines ${r.recap}, words ${r.words}\n    scenes: ${r.scenes}\n    choices: ${r.choices}`);
console.log(`\nERRORS (${errs.length})`); errs.forEach(e => console.log('  ' + e));
console.log(`WARNINGS (${warns.length})`); warns.forEach(w => console.log('  ' + w));
process.exit(errs.length ? 1 : 0);
