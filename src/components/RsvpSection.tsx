import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, CalendarPlus, Heart } from 'lucide-react';
import { INVITE_DATA } from '../data/invite';
import { OrnamentDivider } from './OrnamentDivider';
import { downloadWeddingIcs } from '../utils/calendar';

interface RsvpRecord {
  name: string;
  contact: string;
  attending: 'yes' | 'no';
  guests: number;
  events: string[];
  note: string;
  submittedAt: string;
}

const STORAGE_KEY = 'rohan_kritika_rsvp_v1';

function loadSavedRsvp(): RsvpRecord | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as RsvpRecord) : null;
  } catch {
    return null;
  }
}

export function RsvpSection() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guests, setGuests] = useState(2);
  const [selectedEvents, setSelectedEvents] = useState<string[]>(
    INVITE_DATA.events.map((e) => e.id)
  );
  const [note, setNote] = useState('');
  const [savedRsvp, setSavedRsvp] = useState<RsvpRecord | null>(loadSavedRsvp);
  const [error, setError] = useState('');

  const toggleEvent = (id: string) => {
    setSelectedEvents((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    setError('');

    const record: RsvpRecord = {
      name: name.trim(),
      contact: contact.trim(),
      attending,
      guests: attending === 'yes' ? guests : 0,
      events: attending === 'yes' ? selectedEvents : [],
      note: note.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage errors
    }
    setSavedRsvp(record);
  };

  const downloadIcs = () => {
    downloadWeddingIcs();
  };

  return (
    <section
      id="rsvp"
      className="relative flex min-h-[100svh] flex-col justify-center px-5 py-16"
    >
      <div className="mx-auto w-full">
        <div className="text-center">
          <p className="text-[11px] uppercase tracking-[0.34em] text-deepgreen">
            Kindly Reply
          </p>
          <h2 className="mt-2 font-display text-3xl font-normal text-brown">
            RSVP
          </h2>
          <p className="mt-2 text-base italic text-brown/80">
            {INVITE_DATA.closing}
          </p>
          <OrnamentDivider />
        </div>

        <div className="mt-6 rounded-3xl border border-gold/45 bg-cream/95 p-6 shadow-card stationery-frame">
          <AnimatePresence mode="wait">
            {savedRsvp ? (
              <motion.div
                key="confirmed"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="py-4 text-center"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-coral to-rose text-cream shadow-seal">
                  <Heart className="h-7 w-7 fill-current" />
                </div>
                <h3 className="mt-5 font-script text-4xl text-brown">
                  Thank You, {savedRsvp.name}
                </h3>
                <p className="mt-2 text-base text-brown/85">
                  {savedRsvp.attending === 'yes'
                    ? `We are overjoyed to welcome you (${savedRsvp.guests} ${
                        savedRsvp.guests === 1 ? 'guest' : 'guests'
                      }) to Akola.`
                    : 'We will miss you dearly and carry your blessings in our hearts.'}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  {savedRsvp.attending === 'yes' && (
                    <button
                      type="button"
                      onClick={downloadIcs}
                      className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-deepgreen px-5 py-2.5 font-display text-xs uppercase tracking-[0.2em] text-cream transition hover:bg-sage"
                    >
                      <CalendarPlus className="h-3.5 w-3.5 text-blush" />
                      Add to Calendar
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setSavedRsvp(null)}
                    className="rounded-full border border-gold/60 px-5 py-2.5 font-display text-xs uppercase tracking-[0.2em] text-brown transition hover:bg-blush/30"
                  >
                    Update Response
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs uppercase tracking-[0.2em] text-brown/80">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Deshmukh"
                    className="mt-1.5 w-full rounded-2xl border border-gold/45 bg-cream px-4 py-2.5 text-base text-brown placeholder:text-brown/45 focus:border-rose focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.2em] text-brown/80">
                    Email or Phone
                  </label>
                  <input
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="For celebration updates"
                    className="mt-1.5 w-full rounded-2xl border border-gold/45 bg-cream px-4 py-2.5 text-base text-brown placeholder:text-brown/45 focus:border-rose focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block text-xs uppercase tracking-[0.2em] text-brown/80">
                    Will you be attending?
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setAttending('yes')}
                      className={`rounded-2xl border px-3 py-2.5 text-sm font-medium transition ${
                        attending === 'yes'
                          ? 'border-deepgreen bg-deepgreen text-cream'
                          : 'border-gold/40 bg-cream text-brown hover:bg-blush/25'
                      }`}
                    >
                      Joyfully Accepts
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttending('no')}
                      className={`rounded-2xl border px-3 py-2.5 text-sm font-medium transition ${
                        attending === 'no'
                          ? 'border-rose bg-rose text-cream'
                          : 'border-gold/40 bg-cream text-brown hover:bg-blush/25'
                      }`}
                    >
                      Regretfully Declines
                    </button>
                  </div>
                </div>

                {attending === 'yes' && (
                  <>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.2em] text-brown/80">
                        Number of Guests
                      </label>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="mt-1.5 w-full rounded-2xl border border-gold/45 bg-cream px-4 py-2.5 text-base text-brown focus:border-rose focus:outline-none"
                      >
                        {[1, 2, 3, 4, 5].map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <span className="block text-xs uppercase tracking-[0.2em] text-brown/80">
                        Events Attending
                      </span>
                      <div className="mt-2 grid gap-2">
                        {INVITE_DATA.events.map((ev) => {
                          const checked = selectedEvents.includes(ev.id);
                          return (
                            <button
                              key={ev.id}
                              type="button"
                              onClick={() => toggleEvent(ev.id)}
                              className={`flex items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 text-left text-sm transition ${
                                checked
                                  ? 'border-gold bg-blush/30 text-brown'
                                  : 'border-gold/35 bg-cream text-brown/75'
                              }`}
                            >
                              <span
                                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                                  checked
                                    ? 'border-deepgreen bg-deepgreen text-cream'
                                    : 'border-gold/60'
                                }`}
                              >
                                {checked && <Check className="h-3 w-3" />}
                              </span>
                              <span className="truncate">{ev.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-xs uppercase tracking-[0.2em] text-brown/80">
                    Blessings or Dietary Notes
                  </label>
                  <textarea
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Warm wishes or dietary notes..."
                    className="mt-1.5 w-full rounded-2xl border border-gold/45 bg-cream px-4 py-2.5 text-base text-brown placeholder:text-brown/45 focus:border-rose focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="text-sm font-medium text-rose">{error}</p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-full bg-gradient-to-r from-coral via-rose to-coral py-3.5 font-display text-xs uppercase tracking-[0.28em] text-cream shadow-seal transition hover:brightness-105"
                >
                  Confirm RSVP
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
