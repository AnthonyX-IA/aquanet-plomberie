import { contact, business, horaires } from "@/content";
import { CallButton } from "./Buttons";
import { Icon } from "./Icons";
import { Eyebrow, Container } from "./Primitives";

export function Contact() {
  return (
    <section id="contact" className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="max-w-2xl">
          <Eyebrow>Contact &amp; devis</Eyebrow>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-encre sm:text-5xl">
            {contact.titre}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-acier">
            {contact.texte}
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-14">
          {/* ── Appel direct + horaires + coordonnées ── */}
          <div>
            <div className="rounded-2xl bg-encre p-6 text-white sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-cuivre-clair">
                Appel direct — {business.artisan.prenom}
              </p>
              <a
                href={`tel:${business.telephone.lien}`}
                aria-label={`Appeler AquaNet Plomberie au ${business.telephone.affichage}`}
                className="mt-1 block font-mono text-3xl font-semibold tracking-tight text-white transition-colors hover:text-cuivre-clair focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cuivre sm:text-4xl"
              >
                {business.telephone.affichage}
              </a>
              <CallButton label="Appeler maintenant" full className="mt-5" />
            </div>

            {/* Horaires */}
            <div className="mt-6 overflow-hidden rounded-2xl ring-1 ring-encre/10">
              <table className="w-full text-left text-sm">
                <caption className="bg-brume px-5 py-3 text-left font-display text-base font-bold uppercase tracking-wide text-encre">
                  Horaires
                </caption>
                <tbody className="divide-y divide-encre/10">
                  {horaires.map((h) => (
                    <tr key={h.jour}>
                      <th
                        scope="row"
                        className="px-5 py-3 font-medium text-encre"
                      >
                        {h.jour}
                      </th>
                      <td className="px-5 py-3 text-right font-mono text-acier">
                        {h.heures}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="flex items-center gap-2.5 bg-cuivre/12 px-5 py-3.5 text-sm font-semibold text-encre">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-cuivre" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cuivre" />
                </span>
                Urgences&nbsp;: 7j/7, jour &amp; nuit
              </p>
            </div>

            {/* Coordonnées */}
            <ul className="mt-6 space-y-2.5 text-acier">
              <li className="flex items-center gap-3">
                <Icon name="pin" className="h-5 w-5 shrink-0 text-petrole" />
                {business.adresse.rue}, {business.adresse.codePostal}{" "}
                {business.adresse.ville}
              </li>
              <li className="flex items-center gap-3">
                <Icon name="mail" className="h-5 w-5 shrink-0 text-petrole" />
                <a
                  href={`mailto:${business.email}`}
                  className="underline-offset-2 hover:text-encre hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cuivre"
                >
                  {business.email}
                </a>
              </li>
            </ul>
          </div>

          {/* ── Formulaire de devis (DÉMONSTRATION — désactivé) ── */}
          <div>
            <form
              aria-describedby="form-demo-note"
              className="rounded-2xl bg-brume p-6 ring-1 ring-encre/10 sm:p-8"
            >
              <div
                id="form-demo-note"
                role="note"
                className="mb-6 flex items-start gap-3 rounded-lg border border-cuivre/40 bg-cuivre/10 px-4 py-3 text-sm leading-relaxed text-encre"
              >
                <span className="mt-0.5 shrink-0 rounded bg-cuivre px-1.5 py-0.5 font-mono text-[0.65rem] font-bold uppercase tracking-wide text-encre">
                  Démo
                </span>
                <span>{contact.formulaire.avertissement}</span>
              </div>

              {/* fieldset disabled => tous les champs sont désactivés proprement */}
              <fieldset disabled className="space-y-5">
                <legend className="sr-only">
                  Formulaire de demande de devis (désactivé — démonstration)
                </legend>

                <div>
                  <label
                    htmlFor="nom"
                    className="mb-1.5 block text-sm font-semibold text-encre"
                  >
                    {contact.formulaire.champs.nom}
                  </label>
                  <input
                    id="nom"
                    name="nom"
                    type="text"
                    autoComplete="name"
                    placeholder="Votre nom"
                    className="w-full rounded-lg border border-encre/15 bg-white/70 px-4 py-3 text-encre placeholder:text-acier/60 disabled:cursor-not-allowed disabled:opacity-90"
                  />
                </div>

                <div>
                  <label
                    htmlFor="telephone"
                    className="mb-1.5 block text-sm font-semibold text-encre"
                  >
                    {contact.formulaire.champs.telephone}
                  </label>
                  <input
                    id="telephone"
                    name="telephone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="06 00 00 00 00"
                    className="w-full rounded-lg border border-encre/15 bg-white/70 px-4 py-3 text-encre placeholder:text-acier/60 disabled:cursor-not-allowed disabled:opacity-90"
                  />
                </div>

                <div>
                  <label
                    htmlFor="description"
                    className="mb-1.5 block text-sm font-semibold text-encre"
                  >
                    {contact.formulaire.champs.description}
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows={4}
                    placeholder="Ex. : fuite sous l’évier de la cuisine depuis ce matin…"
                    className="w-full rounded-lg border border-encre/15 bg-white/70 px-4 py-3 text-encre placeholder:text-acier/60 disabled:cursor-not-allowed disabled:opacity-90"
                  />
                </div>

                <button
                  type="submit"
                  disabled
                  className="w-full cursor-not-allowed rounded-plaque bg-acier/30 py-3.5 font-display text-base font-bold uppercase tracking-wide text-encre/50"
                >
                  {contact.formulaire.bouton}
                </button>
              </fieldset>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}
