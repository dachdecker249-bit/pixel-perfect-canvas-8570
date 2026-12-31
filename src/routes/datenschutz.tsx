import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { company, privacyController } from "@/config/site";

const title = "Datenschutzerklärung | R&P Bedachungen";
const description =
  "Informationen zum Umgang mit personenbezogenen Daten auf der Website von R&P Bedachungen.";

export const Route = createFileRoute("/datenschutz")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Datenschutz,
});

function LegalSection({ title: heading, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-xl font-bold">{heading}</h2>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

function Subheading({ children }: { children: ReactNode }) {
  return <h3 className="pt-3 font-display text-base font-bold text-foreground">{children}</h3>;
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="break-words font-medium text-brand underline underline-offset-4"
    >
      {children}
    </a>
  );
}

function Datenschutz() {
  return (
    <main className="section-x mx-auto max-w-3xl py-24">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-brand"
      >
        <ArrowLeft className="size-4" /> Zurück zur Startseite
      </Link>

      <h1 className="mt-8 font-display text-4xl font-extrabold">Datenschutzerklärung</h1>

      <div className="mt-10 space-y-10 text-[0.95rem] leading-relaxed text-foreground/85">
        <LegalSection title="1. Datenschutz auf einen Blick">
          <Subheading>Allgemeine Hinweise</Subheading>
          <p>
            Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren
            personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene
            Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
            Ausführliche Informationen zum Thema Datenschutz entnehmen Sie unserer unter diesem
            Text aufgeführten Datenschutzerklärung.
          </p>

          <Subheading>Datenerfassung auf dieser Website</Subheading>
          <h4 className="font-semibold text-foreground">Wer ist verantwortlich für die Datenerfassung auf dieser Website?</h4>
          <p>
            Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen
            Kontaktdaten können Sie dem Abschnitt „Hinweis zur verantwortlichen Stelle“ in dieser
            Datenschutzerklärung entnehmen.
          </p>
          <h4 className="font-semibold text-foreground">Wie erfassen wir Ihre Daten?</h4>
          <p>
            Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Hierbei kann
            es sich z. B. um Daten handeln, die Sie in ein Kontaktformular eingeben.
          </p>
          <p>
            Andere Daten werden automatisch oder nach Ihrer Einwilligung beim Besuch der Website
            durch unsere IT-Systeme erfasst. Das sind vor allem technische Daten (z. B.
            Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs). Die Erfassung dieser
            Daten erfolgt automatisch, sobald Sie diese Website betreten.
          </p>
          <h4 className="font-semibold text-foreground">Wofür nutzen wir Ihre Daten?</h4>
          <p>
            Ein Teil der Daten wird erhoben, um eine fehlerfreie Bereitstellung der Website zu
            gewährleisten. Andere Daten können zur Analyse Ihres Nutzerverhaltens verwendet werden.
            Sofern über die Website Verträge geschlossen oder angebahnt werden können, werden die
            übermittelten Daten auch für Vertragsangebote, Bestellungen oder sonstige
            Auftragsanfragen verarbeitet.
          </p>
          <h4 className="font-semibold text-foreground">Welche Rechte haben Sie bezüglich Ihrer Daten?</h4>
          <p>
            Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und Zweck
            Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem ein Recht,
            die Berichtigung oder Löschung dieser Daten zu verlangen. Wenn Sie eine Einwilligung zur
            Datenverarbeitung erteilt haben, können Sie diese Einwilligung jederzeit für die Zukunft
            widerrufen. Außerdem haben Sie das Recht, unter bestimmten Umständen die Einschränkung
            der Verarbeitung Ihrer personenbezogenen Daten zu verlangen. Des Weiteren steht Ihnen
            ein Beschwerderecht bei der zuständigen Aufsichtsbehörde zu.
          </p>
          <p>
            Hierzu sowie zu weiteren Fragen zum Thema Datenschutz können Sie sich jederzeit an uns
            wenden.
          </p>

          <Subheading>Analyse-Tools und Tools von Drittanbietern</Subheading>
          <p>
            Beim Besuch dieser Website kann Ihr Surf-Verhalten statistisch ausgewertet werden. Das
            geschieht vor allem mit sogenannten Analyseprogrammen.
          </p>
          <p>
            Detaillierte Informationen zu diesen Analyseprogrammen finden Sie in der folgenden
            Datenschutzerklärung.
          </p>
        </LegalSection>

        <LegalSection title="2. Hosting">
          <p>Wir hosten die Inhalte unserer Website bei folgendem Anbieter:</p>
          <Subheading>All-Inkl</Subheading>
          <p>
            Anbieter ist die ALL-INKL.COM – Neue Medien Münnich, Inh. René Münnich, Hauptstraße 68,
            02742 Friedersdorf (nachfolgend All-Inkl). Details entnehmen Sie der
            Datenschutzerklärung von All-Inkl:{" "}
            <ExternalLink href="https://all-inkl.com/datenschutzinformationen/">
              https://all-inkl.com/datenschutzinformationen/
            </ExternalLink>
            .
          </p>
          <p>
            Die Verwendung von All-Inkl erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Wir
            haben ein berechtigtes Interesse an einer möglichst zuverlässigen Darstellung unserer
            Website. Sofern eine entsprechende Einwilligung abgefragt wurde, erfolgt die
            Verarbeitung ausschließlich auf Grundlage von Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1
            TDDDG, soweit die Einwilligung die Speicherung von Cookies oder den Zugriff auf
            Informationen im Endgerät des Nutzers (z. B. Device-Fingerprinting) im Sinne des TDDDG
            umfasst. Die Einwilligung ist jederzeit widerrufbar.
          </p>
          <Subheading>Auftragsverarbeitung</Subheading>
          <p>
            Wir haben einen Vertrag über Auftragsverarbeitung (AVV) zur Nutzung des oben genannten
            Dienstes geschlossen. Hierbei handelt es sich um einen datenschutzrechtlich
            vorgeschriebenen Vertrag, der gewährleistet, dass dieser die personenbezogenen Daten
            unserer Websitebesucher nur nach unseren Weisungen und unter Einhaltung der DSGVO
            verarbeitet.
          </p>
        </LegalSection>

        <LegalSection title="3. Allgemeine Hinweise und Pflichtinformationen">
          <Subheading>Datenschutz</Subheading>
          <p>
            Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir
            behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den gesetzlichen
            Datenschutzvorschriften sowie dieser Datenschutzerklärung.
          </p>
          <p>
            Wenn Sie diese Website benutzen, werden verschiedene personenbezogene Daten erhoben.
            Personenbezogene Daten sind Daten, mit denen Sie persönlich identifiziert werden können.
            Die vorliegende Datenschutzerklärung erläutert, welche Daten wir erheben und wofür wir
            sie nutzen. Sie erläutert auch, wie und zu welchem Zweck das geschieht.
          </p>
          <p>
            Wir weisen darauf hin, dass die Datenübertragung im Internet (z. B. bei der Kommunikation
            per E-Mail) Sicherheitslücken aufweisen kann. Ein lückenloser Schutz der Daten vor dem
            Zugriff durch Dritte ist nicht möglich.
          </p>

          <Subheading>Hinweis zur verantwortlichen Stelle</Subheading>
          <p>Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:</p>
          <p>
            {privacyController.name}
            <br />
            {company.street}
            <br />
            {company.zipCity}
            <br />
            Deutschland
          </p>
          <p>
            Telefon: {privacyController.phone}
            <br />
            E-Mail: {privacyController.email}
          </p>
          <p>
            Verantwortliche Stelle ist die natürliche oder juristische Person, die allein oder
            gemeinsam mit anderen über die Zwecke und Mittel der Verarbeitung von personenbezogenen
            Daten (z. B. Namen, E-Mail-Adressen o. Ä.) entscheidet.
          </p>

          <Subheading>Speicherdauer</Subheading>
          <p>
            Soweit innerhalb dieser Datenschutzerklärung keine speziellere Speicherdauer genannt
            wurde, verbleiben Ihre personenbezogenen Daten bei uns, bis der Zweck für die
            Datenverarbeitung entfällt. Wenn Sie ein berechtigtes Löschersuchen geltend machen oder
            eine Einwilligung zur Datenverarbeitung widerrufen, werden Ihre Daten gelöscht, sofern
            wir keine anderen rechtlich zulässigen Gründe für die Speicherung Ihrer
            personenbezogenen Daten haben (z. B. steuer- oder handelsrechtliche
            Aufbewahrungsfristen); im letztgenannten Fall erfolgt die Löschung nach Fortfall dieser
            Gründe.
          </p>

          <Subheading>Allgemeine Hinweise zu den Rechtsgrundlagen der Datenverarbeitung auf dieser Website</Subheading>
          <p>
            Sofern Sie in die Datenverarbeitung eingewilligt haben, verarbeiten wir Ihre
            personenbezogenen Daten auf Grundlage von Art. 6 Abs. 1 lit. a DSGVO bzw. Art. 9 Abs. 2
            lit. a DSGVO, sofern besondere Datenkategorien nach Art. 9 Abs. 1 DSGVO verarbeitet
            werden. Im Falle einer ausdrücklichen Einwilligung in die Übertragung personenbezogener
            Daten in Drittstaaten erfolgt die Datenverarbeitung außerdem auf Grundlage von Art. 49
            Abs. 1 lit. a DSGVO. Sofern Sie in die Speicherung von Cookies oder in den Zugriff auf
            Informationen in Ihr Endgerät (z. B. via Device-Fingerprinting) eingewilligt haben,
            erfolgt die Datenverarbeitung zusätzlich auf Grundlage von § 25 Abs. 1 TDDDG. Die
            Einwilligung ist jederzeit widerrufbar. Sind Ihre Daten zur Vertragserfüllung oder zur
            Durchführung vorvertraglicher Maßnahmen erforderlich, verarbeiten wir Ihre Daten auf
            Grundlage des Art. 6 Abs. 1 lit. b DSGVO. Des Weiteren verarbeiten wir Ihre Daten, sofern
            diese zur Erfüllung einer rechtlichen Verpflichtung erforderlich sind auf Grundlage von
            Art. 6 Abs. 1 lit. c DSGVO. Die Datenverarbeitung kann ferner auf Grundlage unseres
            berechtigten Interesses nach Art. 6 Abs. 1 lit. f DSGVO erfolgen. Über die jeweils im
            Einzelfall einschlägigen Rechtsgrundlagen wird in den folgenden Absätzen dieser
            Datenschutzerklärung informiert.
          </p>

          <Subheading>Empfänger von personenbezogenen Daten</Subheading>
          <p>
            Im Rahmen unserer Geschäftstätigkeit arbeiten wir mit verschiedenen externen Stellen
            zusammen. Dabei ist teilweise auch eine Übermittlung von personenbezogenen Daten an
            diese externen Stellen erforderlich. Wir geben personenbezogene Daten nur dann an
            externe Stellen weiter, wenn dies im Rahmen einer Vertragserfüllung erforderlich ist,
            wenn wir gesetzlich hierzu verpflichtet sind (z. B. Weitergabe von Daten an
            Steuerbehörden), wenn wir ein berechtigtes Interesse nach Art. 6 Abs. 1 lit. f DSGVO an
            der Weitergabe haben oder wenn eine sonstige Rechtsgrundlage die Datenweitergabe
            erlaubt. Beim Einsatz von Auftragsverarbeitern geben wir personenbezogene Daten unserer
            Kunden nur auf Grundlage eines gültigen Vertrags über Auftragsverarbeitung weiter. Im
            Falle einer gemeinsamen Verarbeitung wird ein Vertrag über gemeinsame Verarbeitung
            geschlossen.
          </p>

          <Subheading>Widerruf Ihrer Einwilligung zur Datenverarbeitung</Subheading>
          <p>
            Viele Datenverarbeitungsvorgänge sind nur mit Ihrer ausdrücklichen Einwilligung möglich.
            Sie können eine bereits erteilte Einwilligung jederzeit widerrufen. Die Rechtmäßigkeit
            der bis zum Widerruf erfolgten Datenverarbeitung bleibt vom Widerruf unberührt.
          </p>

          <Subheading>Widerspruchsrecht gegen die Datenerhebung in besonderen Fällen sowie gegen Direktwerbung (Art. 21 DSGVO)</Subheading>
          <p>
            WENN DIE DATENVERARBEITUNG AUF GRUNDLAGE VON ART. 6 ABS. 1 LIT. E ODER F DSGVO ERFOLGT,
            HABEN SIE JEDERZEIT DAS RECHT, AUS GRÜNDEN, DIE SICH AUS IHRER BESONDEREN SITUATION
            ERGEBEN, GEGEN DIE VERARBEITUNG IHRER PERSONENBEZOGENEN DATEN WIDERSPRUCH EINZULEGEN;
            DIES GILT AUCH FÜR EIN AUF DIESE BESTIMMUNGEN GESTÜTZTES PROFILING. DIE JEWEILIGE
            RECHTSGRUNDLAGE, AUF DENEN EINE VERARBEITUNG BERUHT, ENTNEHMEN SIE DIESER
            DATENSCHUTZERKLÄRUNG. WENN SIE WIDERSPRUCH EINLEGEN, WERDEN WIR IHRE BETROFFENEN
            PERSONENBEZOGENEN DATEN NICHT MEHR VERARBEITEN, ES SEI DENN, WIR KÖNNEN ZWINGENDE
            SCHUTZWÜRDIGE GRÜNDE FÜR DIE VERARBEITUNG NACHWEISEN, DIE IHRE INTERESSEN, RECHTE UND
            FREIHEITEN ÜBERWIEGEN ODER DIE VERARBEITUNG DIENT DER GELTENDMACHUNG, AUSÜBUNG ODER
            VERTEIDIGUNG VON RECHTSANSPRÜCHEN (WIDERSPRUCH NACH ART. 21 ABS. 1 DSGVO).
          </p>
          <p>
            WERDEN IHRE PERSONENBEZOGENEN DATEN VERARBEITET, UM DIREKTWERBUNG ZU BETREIBEN, SO HABEN
            SIE DAS RECHT, JEDERZEIT WIDERSPRUCH GEGEN DIE VERARBEITUNG SIE BETREFFENDER
            PERSONENBEZOGENER DATEN ZUM ZWECKE DERARTIGER WERBUNG EINZULEGEN; DIES GILT AUCH FÜR DAS
            PROFILING, SOWEIT ES MIT SOLCHER DIREKTWERBUNG IN VERBINDUNG STEHT. WENN SIE
            WIDERSPRECHEN, WERDEN IHRE PERSONENBEZOGENEN DATEN ANSCHLIESSEND NICHT MEHR ZUM ZWECKE
            DER DIREKTWERBUNG VERWENDET (WIDERSPRUCH NACH ART. 21 ABS. 2 DSGVO).
          </p>

          <Subheading>Beschwerderecht bei der zuständigen Aufsichtsbehörde</Subheading>
          <p>
            Im Falle von Verstößen gegen die DSGVO steht den Betroffenen ein Beschwerderecht bei
            einer Aufsichtsbehörde, insbesondere in dem Mitgliedstaat ihres gewöhnlichen
            Aufenthalts, ihres Arbeitsplatzes oder des Orts des mutmaßlichen Verstoßes zu. Das
            Beschwerderecht besteht unbeschadet anderweitiger verwaltungsrechtlicher oder
            gerichtlicher Rechtsbehelfe.
          </p>

          <Subheading>Recht auf Datenübertragbarkeit</Subheading>
          <p>
            Sie haben das Recht, Daten, die wir auf Grundlage Ihrer Einwilligung oder in Erfüllung
            eines Vertrags automatisiert verarbeiten, an sich oder an einen Dritten in einem
            gängigen, maschinenlesbaren Format aushändigen zu lassen. Sofern Sie die direkte
            Übertragung der Daten an einen anderen Verantwortlichen verlangen, erfolgt dies nur,
            soweit es technisch machbar ist.
          </p>

          <Subheading>Auskunft, Berichtigung und Löschung</Subheading>
          <p>
            Sie haben im Rahmen der geltenden gesetzlichen Bestimmungen jederzeit das Recht auf
            unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten, deren Herkunft
            und Empfänger und den Zweck der Datenverarbeitung und ggf. ein Recht auf Berichtigung
            oder Löschung dieser Daten. Hierzu sowie zu weiteren Fragen zum Thema personenbezogene
            Daten können Sie sich jederzeit an uns wenden.
          </p>

          <Subheading>Recht auf Einschränkung der Verarbeitung</Subheading>
          <p>
            Sie haben das Recht, die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu
            verlangen. Hierzu können Sie sich jederzeit an uns wenden. Das Recht auf Einschränkung
            der Verarbeitung besteht in folgenden Fällen:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              Wenn Sie die Richtigkeit Ihrer bei uns gespeicherten personenbezogenen Daten
              bestreiten, benötigen wir in der Regel Zeit, um dies zu überprüfen. Für die Dauer der
              Prüfung haben Sie das Recht, die Einschränkung der Verarbeitung Ihrer
              personenbezogenen Daten zu verlangen.
            </li>
            <li>
              Wenn die Verarbeitung Ihrer personenbezogenen Daten unrechtmäßig geschah/geschieht,
              können Sie statt der Löschung die Einschränkung der Verarbeitung Ihrer
              personenbezogenen Daten verlangen.
            </li>
            <li>
              Wenn wir Ihre personenbezogenen Daten nicht mehr benötigen, Sie sie jedoch zur
              Ausübung, Verteidigung oder Geltendmachung von Rechtsansprüchen benötigen, haben Sie
              das Recht, statt der Löschung die Einschränkung der Verarbeitung Ihrer
              personenbezogenen Daten zu verlangen.
            </li>
            <li>
              Wenn Sie einen Widerspruch nach Art. 21 Abs. 1 DSGVO eingelegt haben, muss eine
              Abwägung zwischen Ihren und unseren Interessen vorgenommen werden. Solange noch nicht
              feststeht, wessen Interessen überwiegen, haben Sie das Recht, die Einschränkung der
              Verarbeitung Ihrer personenbezogenen Daten zu verlangen.
            </li>
          </ul>
          <p>
            Wenn Sie die Verarbeitung Ihrer personenbezogenen Daten eingeschränkt haben, dürfen diese
            Daten – von ihrer Speicherung abgesehen – nur mit Ihrer Einwilligung oder zur
            Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen oder zum Schutz der
            Rechte einer anderen natürlichen oder juristischen Person oder aus Gründen eines
            wichtigen öffentlichen Interesses der Europäischen Union oder eines Mitgliedstaats
            verarbeitet werden.
          </p>

          <Subheading>SSL- bzw. TLS-Verschlüsselung</Subheading>
          <p>
            Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher
            Inhalte, wie zum Beispiel Bestellungen oder Anfragen, die Sie an uns als Seitenbetreiber
            senden, eine SSL- bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie
            daran, dass die Adresszeile des Browsers von „http://“ auf „https://“ wechselt und an dem
            Schloss-Symbol in Ihrer Browserzeile.
          </p>
          <p>
            Wenn die SSL- bzw. TLS-Verschlüsselung aktiviert ist, können die Daten, die Sie an uns
            übermitteln, nicht von Dritten mitgelesen werden.
          </p>

          <Subheading>Widerspruch gegen Werbe-E-Mails</Subheading>
          <p>
            Der Nutzung von im Rahmen der Impressumspflicht veröffentlichten Kontaktdaten zur
            Übersendung von nicht ausdrücklich angeforderter Werbung und Informationsmaterialien
            wird hiermit widersprochen. Die Betreiber der Seiten behalten sich ausdrücklich
            rechtliche Schritte im Falle der unverlangten Zusendung von Werbeinformationen, etwa
            durch Spam-E-Mails, vor.
          </p>
        </LegalSection>

        <LegalSection title="4. Datenerfassung auf dieser Website">
          <Subheading>Cookies</Subheading>
          <p>
            Unsere Internetseiten verwenden so genannte „Cookies“. Cookies sind kleine Datenpakete
            und richten auf Ihrem Endgerät keinen Schaden an. Sie werden entweder vorübergehend für
            die Dauer einer Sitzung (Session-Cookies) oder dauerhaft (permanente Cookies) auf Ihrem
            Endgerät gespeichert. Session-Cookies werden nach Ende Ihres Besuchs automatisch
            gelöscht. Permanente Cookies bleiben auf Ihrem Endgerät gespeichert, bis Sie diese
            selbst löschen oder eine automatische Löschung durch Ihren Webbrowser erfolgt.
          </p>
          <p>
            Cookies können von uns (First-Party-Cookies) oder von Drittunternehmen stammen (sog.
            Third-Party-Cookies). Third-Party-Cookies ermöglichen die Einbindung bestimmter
            Dienstleistungen von Drittunternehmen innerhalb von Webseiten (z. B. Cookies zur
            Abwicklung von Zahlungsdienstleistungen).
          </p>
          <p>
            Cookies haben verschiedene Funktionen. Zahlreiche Cookies sind technisch notwendig, da
            bestimmte Webseitenfunktionen ohne diese nicht funktionieren würden (z. B. die
            Warenkorbfunktion oder die Anzeige von Videos). Andere Cookies können zur Auswertung des
            Nutzerverhaltens oder zu Werbezwecken verwendet werden.
          </p>
          <p>
            Cookies, die zur Durchführung des elektronischen Kommunikationsvorgangs, zur
            Bereitstellung bestimmter, von Ihnen erwünschter Funktionen (z. B. für die
            Warenkorbfunktion) oder zur Optimierung der Website (z. B. Cookies zur Messung des
            Webpublikums) erforderlich sind (notwendige Cookies), werden auf Grundlage von Art. 6
            Abs. 1 lit. f DSGVO gespeichert, sofern keine andere Rechtsgrundlage angegeben wird. Der
            Websitebetreiber hat ein berechtigtes Interesse an der Speicherung von notwendigen
            Cookies zur technisch fehlerfreien und optimierten Bereitstellung seiner Dienste. Sofern
            eine Einwilligung zur Speicherung von Cookies und vergleichbaren
            Wiedererkennungstechnologien abgefragt wurde, erfolgt die Verarbeitung ausschließlich
            auf Grundlage dieser Einwilligung (Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG); die
            Einwilligung ist jederzeit widerrufbar.
          </p>
          <p>
            Sie können Ihren Browser so einstellen, dass Sie über das Setzen von Cookies informiert
            werden und Cookies nur im Einzelfall erlauben, die Annahme von Cookies für bestimmte
            Fälle oder generell ausschließen sowie das automatische Löschen der Cookies beim
            Schließen des Browsers aktivieren. Bei der Deaktivierung von Cookies kann die
            Funktionalität dieser Website eingeschränkt sein.
          </p>
          <p>
            Welche Cookies und Dienste auf dieser Website eingesetzt werden, können Sie dieser
            Datenschutzerklärung entnehmen.
          </p>

          <Subheading>Einwilligung mit Complianz</Subheading>
          <p>
            Unsere Website nutzt die Consent-Technologie von Complianz, um Ihre Einwilligung zur
            Speicherung bestimmter Cookies auf Ihrem Endgerät oder zum Einsatz bestimmter
            Technologien einzuholen und diese datenschutzkonform zu dokumentieren. Anbieter dieser
            Technologie ist Complianz B.V., Kalmarweg 14-5, 9723 JG Groningen, Niederlande (im
            Folgenden „Complianz“).
          </p>
          <p>
            Complianz wird auf unseren Servern gehostet, sodass keine Verbindung zu den Servern des
            Anbieters von Complianz hergestellt wird. Complianz speichert einen Cookie in Ihrem
            Browser, um Ihnen die erteilten Einwilligungen bzw. deren Widerruf zuordnen zu können.
            Die so erfassten Daten werden gespeichert, bis Sie uns zur Löschung auffordern, den
            Complianz-Cookie selbst löschen oder der Zweck für die Datenspeicherung entfällt.
            Zwingende gesetzliche Aufbewahrungspflichten bleiben unberührt.
          </p>
          <p>
            Der Einsatz von Complianz erfolgt, um die gesetzlich vorgeschriebenen Einwilligungen für
            den Einsatz von Cookies einzuholen. Rechtsgrundlage hierfür ist Art. 6 Abs. 1 lit. c
            DSGVO.
          </p>

          <Subheading>Server-Log-Dateien</Subheading>
          <p>
            Der Provider der Seiten erhebt und speichert automatisch Informationen in so genannten
            Server-Log-Dateien, die Ihr Browser automatisch an uns übermittelt. Dies sind:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Browsertyp und Browserversion</li>
            <li>verwendetes Betriebssystem</li>
            <li>Referrer URL</li>
            <li>Hostname des zugreifenden Rechners</li>
            <li>Uhrzeit der Serveranfrage</li>
            <li>IP-Adresse</li>
          </ul>
          <p>Eine Zusammenführung dieser Daten mit anderen Datenquellen wird nicht vorgenommen.</p>
          <p>
            Die Erfassung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Der
            Websitebetreiber hat ein berechtigtes Interesse an der technisch fehlerfreien
            Darstellung und der Optimierung seiner Website – hierzu müssen die Server-Log-Files
            erfasst werden.
          </p>

          <Subheading>Kontaktformular</Subheading>
          <p>
            Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem
            Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung
            der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben
            wir nicht ohne Ihre Einwilligung weiter.
          </p>
          <p>
            Die Verarbeitung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO,
            sofern Ihre Anfrage mit der Erfüllung eines Vertrags zusammenhängt oder zur Durchführung
            vorvertraglicher Maßnahmen erforderlich ist. In allen übrigen Fällen beruht die
            Verarbeitung auf unserem berechtigten Interesse an der effektiven Bearbeitung der an uns
            gerichteten Anfragen (Art. 6 Abs. 1 lit. f DSGVO) oder auf Ihrer Einwilligung (Art. 6
            Abs. 1 lit. a DSGVO) sofern diese abgefragt wurde; die Einwilligung ist jederzeit
            widerrufbar.
          </p>
          <p>
            Die von Ihnen im Kontaktformular eingegebenen Daten verbleiben bei uns, bis Sie uns zur
            Löschung auffordern, Ihre Einwilligung zur Speicherung widerrufen oder der Zweck für die
            Datenspeicherung entfällt (z. B. nach abgeschlossener Bearbeitung Ihrer Anfrage).
            Zwingende gesetzliche Bestimmungen – insbesondere Aufbewahrungsfristen – bleiben
            unberührt.
          </p>

          <Subheading>Anfrage per E-Mail, Telefon oder Telefax</Subheading>
          <p>
            Wenn Sie uns per E-Mail, Telefon oder Telefax kontaktieren, wird Ihre Anfrage inklusive
            aller daraus hervorgehenden personenbezogenen Daten (Name, Anfrage) zum Zwecke der
            Bearbeitung Ihres Anliegens bei uns gespeichert und verarbeitet. Diese Daten geben wir
            nicht ohne Ihre Einwilligung weiter.
          </p>
          <p>
            Die Verarbeitung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO,
            sofern Ihre Anfrage mit der Erfüllung eines Vertrags zusammenhängt oder zur Durchführung
            vorvertraglicher Maßnahmen erforderlich ist. In allen übrigen Fällen beruht die
            Verarbeitung auf unserem berechtigten Interesse an der effektiven Bearbeitung der an uns
            gerichteten Anfragen (Art. 6 Abs. 1 lit. f DSGVO) oder auf Ihrer Einwilligung (Art. 6
            Abs. 1 lit. a DSGVO) sofern diese abgefragt wurde; die Einwilligung ist jederzeit
            widerrufbar.
          </p>
          <p>
            Die von Ihnen an uns per Kontaktanfragen übersandten Daten verbleiben bei uns, bis Sie
            uns zur Löschung auffordern, Ihre Einwilligung zur Speicherung widerrufen oder der Zweck
            für die Datenspeicherung entfällt (z. B. nach abgeschlossener Bearbeitung Ihres
            Anliegens). Zwingende gesetzliche Bestimmungen – insbesondere gesetzliche
            Aufbewahrungsfristen – bleiben unberührt.
          </p>

          <Subheading>Kommunikation via WhatsApp</Subheading>
          <p>
            Für die Kommunikation mit unseren Kunden und sonstigen Dritten nutzen wir unter anderem
            den Instant-Messaging-Dienst WhatsApp. Anbieter ist die WhatsApp Ireland Limited, 4 Grand
            Canal Square, Grand Canal Harbour, Dublin 2, Irland.
          </p>
          <p>
            Die Kommunikation erfolgt über eine Ende-zu-Ende-Verschlüsselung (Peer-to-Peer), die
            verhindert, dass WhatsApp oder sonstige Dritte Zugriff auf die Kommunikationsinhalte
            erlangen können. WhatsApp erhält jedoch Zugriff auf Metadaten, die im Zuge des
            Kommunikationsvorgangs entstehen (z. B. Absender, Empfänger und Zeitpunkt). Wir weisen
            ferner darauf hin, dass WhatsApp nach eigener Aussage, personenbezogene Daten seiner
            Nutzer mit seiner in den USA ansässigen Konzernmutter Meta teilt. Weitere Details zur
            Datenverarbeitung finden Sie in der Datenschutzrichtlinie von WhatsApp unter:{" "}
            <ExternalLink href="https://www.whatsapp.com/legal/#privacy-policy">
              https://www.whatsapp.com/legal/#privacy-policy
            </ExternalLink>
            .
          </p>
          <p>
            Der Einsatz von WhatsApp erfolgt auf Grundlage unseres berechtigten Interesses an einer
            möglichst schnellen und effektiven Kommunikation mit Kunden, Interessenten und sonstigen
            Geschäfts- und Vertragspartnern (Art. 6 Abs. 1 lit. f DSGVO). Sofern eine entsprechende
            Einwilligung abgefragt wurde, erfolgt die Datenverarbeitung ausschließlich auf Grundlage
            der Einwilligung; diese ist jederzeit mit Wirkung für die Zukunft widerrufbar.
          </p>
          <p>
            Die zwischen Ihnen und uns auf WhatsApp ausgetauschten Kommunikationsinhalte verbleiben
            bei uns, bis Sie uns zur Löschung auffordern, Ihre Einwilligung zur Speicherung
            widerrufen oder der Zweck für die Datenspeicherung entfällt (z. B. nach abgeschlossener
            Bearbeitung Ihrer Anfrage). Zwingende gesetzliche Bestimmungen – insbesondere
            Aufbewahrungsfristen – bleiben unberührt.
          </p>
          <p>
            Das Unternehmen verfügt über eine Zertifizierung nach dem „EU-US Data Privacy Framework“
            (DPF). Der DPF ist ein Übereinkommen zwischen der Europäischen Union und den USA, der
            die Einhaltung europäischer Datenschutzstandards bei Datenverarbeitungen in den USA
            gewährleisten soll. Jedes nach dem DPF zertifizierte Unternehmen verpflichtet sich,
            diese Datenschutzstandards einzuhalten. Weitere Informationen hierzu erhalten Sie vom
            Anbieter unter folgendem Link:{" "}
            <ExternalLink href="https://www.dataprivacyframework.gov/participant/7735">
              https://www.dataprivacyframework.gov/participant/7735
            </ExternalLink>
            .
          </p>
          <p>Wir nutzen WhatsApp in der Variante „WhatsApp Business“.</p>
          <p>
            Die Datenübertragung in die USA wird auf die Standardvertragsklauseln der EU-Kommission
            gestützt. Details finden Sie hier:{" "}
            <ExternalLink href="https://www.whatsapp.com/legal/business-data-transfer-addendum">
              https://www.whatsapp.com/legal/business-data-transfer-addendum
            </ExternalLink>
            .
          </p>
          <p>Wir haben einen Vertrag über Auftragsverarbeitung (AVV) mit dem oben genannten Anbieter geschlossen.</p>

          <Subheading>Google Fonts (lokales Hosting)</Subheading>
          <p>
            Diese Seite nutzt zur einheitlichen Darstellung von Schriftarten so genannte Google
            Fonts, die von Google bereitgestellt werden. Die Google Fonts sind lokal installiert.
            Eine Verbindung zu Servern von Google findet dabei nicht statt.
          </p>
          <p>
            Weitere Informationen zu Google Fonts finden Sie unter{" "}
            <ExternalLink href="https://developers.google.com/fonts/faq">
              https://developers.google.com/fonts/faq
            </ExternalLink>{" "}
            und in der Datenschutzerklärung von Google:{" "}
            <ExternalLink href="https://policies.google.com/privacy?hl=de">
              https://policies.google.com/privacy?hl=de
            </ExternalLink>
            .
          </p>
        </LegalSection>

        <LegalSection title="5. Audio- und Videokonferenzen">
          <Subheading>Datenverarbeitung</Subheading>
          <p>
            Für die Kommunikation mit unseren Kunden setzen wir unter anderen Online-Konferenz-Tools
            ein. Die im Einzelnen von uns genutzten Tools sind unten aufgelistet. Wenn Sie mit uns
            per Video- oder Audiokonferenz via Internet kommunizieren, werden Ihre personenbezogenen
            Daten von uns und dem Anbieter des jeweiligen Konferenz-Tools erfasst und verarbeitet.
          </p>
          <p>
            Die Konferenz-Tools erfassen dabei alle Daten, die Sie zur Nutzung der Tools
            bereitstellen/einsetzen (E-Mail-Adresse und/oder Ihre Telefonnummer). Ferner verarbeiten
            die Konferenz-Tools die Dauer der Konferenz, Beginn und Ende (Zeit) der Teilnahme,
            Anzahl der Teilnehmer und sonstige „Kontextinformationen“ im Zusammenhang mit dem
            Kommunikationsvorgang (Metadaten).
          </p>
          <p>
            Des Weiteren verarbeitet der Anbieter des Tools alle technischen Daten, die zur
            Abwicklung der Online-Kommunikation erforderlich sind. Dies umfasst insbesondere
            IP-Adressen, MAC-Adressen, Geräte-IDs, Gerätetyp, Betriebssystemtyp und -version,
            Client-Version, Kameratyp, Mikrofon oder Lautsprecher sowie die Art der Verbindung.
          </p>
          <p>
            Sofern innerhalb des Tools Inhalte ausgetauscht, hochgeladen oder in sonstiger Weise
            bereitgestellt werden, werden diese ebenfalls auf den Servern der Tool-Anbieter
            gespeichert. Zu solchen Inhalten zählen insbesondere Cloud-Aufzeichnungen,
            Chat-/Sofortnachrichten, Voicemails hochgeladene Fotos und Videos, Dateien, Whiteboards
            und andere Informationen, die während der Nutzung des Dienstes geteilt werden.
          </p>
          <p>
            Bitte beachten Sie, dass wir nicht vollumfänglich Einfluss auf die Datenverarbeitung der
            verwendeten Tools haben. Unsere Möglichkeiten richten sich maßgeblich nach der
            Unternehmenspolitik des jeweiligen Anbieters. Weitere Hinweise zur Datenverarbeitung
            finden Sie in den Datenschutzerklärungen der jeweils eingesetzten Tools, die wir unter
            diesem Text aufgeführt haben.
          </p>

          <Subheading>Zweck und Rechtsgrundlagen</Subheading>
          <p>
            Die Konferenz-Tools werden genutzt, um mit angehenden oder bestehenden Vertragspartnern
            zu kommunizieren oder bestimmte Leistungen gegenüber unseren Kunden anzubieten (Art. 6
            Abs. 1 lit. b DSGVO). Des Weiteren dient der Einsatz der Tools der allgemeinen
            Vereinfachung und Beschleunigung der Kommunikation mit uns bzw. unserem Unternehmen
            (berechtigtes Interesse im Sinne von Art. 6 Abs. 1 lit. f DSGVO). Soweit eine
            Einwilligung abgefragt wurde, erfolgt der Einsatz der betreffenden Tools auf Grundlage
            dieser Einwilligung; die Einwilligung ist jederzeit mit Wirkung für die Zukunft
            widerrufbar.
          </p>

          <Subheading>Speicherdauer</Subheading>
          <p>
            Die unmittelbar von uns über die Video- und Konferenz-Tools erfassten Daten werden von
            unseren Systemen gelöscht, sobald Sie uns zur Löschung auffordern, Ihre Einwilligung zur
            Speicherung widerrufen oder der Zweck für die Datenspeicherung entfällt. Gespeicherte
            Cookies verbleiben auf Ihrem Endgerät, bis Sie sie löschen. Zwingende gesetzliche
            Aufbewahrungsfristen bleiben unberührt.
          </p>
          <p>
            Auf die Speicherdauer Ihrer Daten, die von den Betreibern der Konferenz-Tools zu eigenen
            Zwecken gespeichert werden, haben wir keinen Einfluss. Für Einzelheiten dazu informieren
            Sie sich bitte direkt bei den Betreibern der Konferenz-Tools.
          </p>

          <Subheading>Eingesetzte Konferenz-Tools</Subheading>
          <p>Wir setzen folgende Konferenz-Tools ein:</p>

          <h4 className="pt-2 font-display text-lg font-bold text-foreground">Zoom</h4>
          <p>
            Wir nutzen Zoom. Anbieter dieses Dienstes ist die Zoom Communications Inc., San Jose, 55
            Almaden Boulevard, 6th Floor, San Jose, CA 95113, USA. Details zur Datenverarbeitung
            entnehmen Sie der Datenschutzerklärung von Zoom:{" "}
            <ExternalLink href="https://explore.zoom.us/de/privacy/">
              https://explore.zoom.us/de/privacy/
            </ExternalLink>
            .
          </p>
          <p>
            Die Datenübertragung in die USA wird auf die Standardvertragsklauseln der EU-Kommission
            gestützt. Details finden Sie hier:{" "}
            <ExternalLink href="https://explore.zoom.us/de/privacy/">
              https://explore.zoom.us/de/privacy/
            </ExternalLink>
            .
          </p>
          <p>
            Das Unternehmen verfügt über eine Zertifizierung nach dem „EU-US Data Privacy Framework“
            (DPF). Der DPF ist ein Übereinkommen zwischen der Europäischen Union und den USA, der
            die Einhaltung europäischer Datenschutzstandards bei Datenverarbeitungen in den USA
            gewährleisten soll. Jedes nach dem DPF zertifizierte Unternehmen verpflichtet sich,
            diese Datenschutzstandards einzuhalten. Weitere Informationen hierzu erhalten Sie vom
            Anbieter unter folgendem Link:{" "}
            <ExternalLink href="https://www.dataprivacyframework.gov/participant/5728">
              https://www.dataprivacyframework.gov/participant/5728
            </ExternalLink>
            .
          </p>
          <h4 className="font-semibold text-foreground">Auftragsverarbeitung</h4>
          <p>
            Wir haben einen Vertrag über Auftragsverarbeitung (AVV) zur Nutzung des oben genannten
            Dienstes geschlossen. Hierbei handelt es sich um einen datenschutzrechtlich
            vorgeschriebenen Vertrag, der gewährleistet, dass dieser die personenbezogenen Daten
            unserer Websitebesucher nur nach unseren Weisungen und unter Einhaltung der DSGVO
            verarbeitet.
          </p>

          <h4 className="pt-2 font-display text-lg font-bold text-foreground">TeamViewer</h4>
          <p>
            Wir nutzen TeamViewer. Anbieter ist die TeamViewer Germany GmbH, Jahnstr. 30, 73037
            Göppingen. Details zur Datenverarbeitung entnehmen Sie der Datenschutzerklärung von
            TeamViewer:{" "}
            <ExternalLink href="https://www.teamviewer.com/de/datenschutzerklaerung/">
              https://www.teamviewer.com/de/datenschutzerklaerung/
            </ExternalLink>
            .
          </p>
          <h4 className="font-semibold text-foreground">Auftragsverarbeitung</h4>
          <p>
            Wir haben einen Vertrag über Auftragsverarbeitung (AVV) zur Nutzung des oben genannten
            Dienstes geschlossen. Hierbei handelt es sich um einen datenschutzrechtlich
            vorgeschriebenen Vertrag, der gewährleistet, dass dieser die personenbezogenen Daten
            unserer Websitebesucher nur nach unseren Weisungen und unter Einhaltung der DSGVO
            verarbeitet.
          </p>

          <h4 className="pt-2 font-display text-lg font-bold text-foreground">Skype for Business</h4>
          <p>
            Wir nutzen Skype for Business. Anbieter ist Skype Communications SARL, Mutterunternehmen
            Microsoft Corporation, 23-29 Rives de Clausen, L-2165 Luxembourg. Details zur
            Datenverarbeitung entnehmen Sie der Datenschutzerklärung von Skype:{" "}
            <ExternalLink href="https://privacy.microsoft.com/de-de/privacystatement/">
              https://privacy.microsoft.com/de-de/privacystatement/
            </ExternalLink>
            .
          </p>
          <p>
            Das Unternehmen verfügt über eine Zertifizierung nach dem „EU-US Data Privacy Framework“
            (DPF). Der DPF ist ein Übereinkommen zwischen der Europäischen Union und den USA, der
            die Einhaltung europäischer Datenschutzstandards bei Datenverarbeitungen in den USA
            gewährleisten soll. Jedes nach dem DPF zertifizierte Unternehmen verpflichtet sich,
            diese Datenschutzstandards einzuhalten. Weitere Informationen hierzu erhalten Sie vom
            Anbieter unter folgendem Link:{" "}
            <ExternalLink href="https://www.dataprivacyframework.gov/participant/6474">
              https://www.dataprivacyframework.gov/participant/6474
            </ExternalLink>
            .
          </p>
          <h4 className="font-semibold text-foreground">Auftragsverarbeitung</h4>
          <p>
            Wir haben einen Vertrag über Auftragsverarbeitung (AVV) zur Nutzung des oben genannten
            Dienstes geschlossen. Hierbei handelt es sich um einen datenschutzrechtlich
            vorgeschriebenen Vertrag, der gewährleistet, dass dieser die personenbezogenen Daten
            unserer Websitebesucher nur nach unseren Weisungen und unter Einhaltung der DSGVO
            verarbeitet.
          </p>

          <h4 className="pt-2 font-display text-lg font-bold text-foreground">Microsoft Teams</h4>
          <p>
            Wir nutzen Microsoft Teams. Anbieter ist die Microsoft Ireland Operations Limited, One
            Microsoft Place, South County Business Park, Leopardstown, Dublin 18, Irland. Details zur
            Datenverarbeitung entnehmen Sie der Datenschutzerklärung von Microsoft Teams:{" "}
            <ExternalLink href="https://privacy.microsoft.com/de-de/privacystatement">
              https://privacy.microsoft.com/de-de/privacystatement
            </ExternalLink>
            .
          </p>
          <p>
            Das Unternehmen verfügt über eine Zertifizierung nach dem „EU-US Data Privacy Framework“
            (DPF). Der DPF ist ein Übereinkommen zwischen der Europäischen Union und den USA, der
            die Einhaltung europäischer Datenschutzstandards bei Datenverarbeitungen in den USA
            gewährleisten soll. Jedes nach dem DPF zertifizierte Unternehmen verpflichtet sich,
            diese Datenschutzstandards einzuhalten. Weitere Informationen hierzu erhalten Sie vom
            Anbieter unter folgendem Link:{" "}
            <ExternalLink href="https://www.dataprivacyframework.gov/participant/6474">
              https://www.dataprivacyframework.gov/participant/6474
            </ExternalLink>
            .
          </p>
          <h4 className="font-semibold text-foreground">Auftragsverarbeitung</h4>
          <p>
            Wir haben einen Vertrag über Auftragsverarbeitung (AVV) zur Nutzung des oben genannten
            Dienstes geschlossen. Hierbei handelt es sich um einen datenschutzrechtlich
            vorgeschriebenen Vertrag, der gewährleistet, dass dieser die personenbezogenen Daten
            unserer Websitebesucher nur nach unseren Weisungen und unter Einhaltung der DSGVO
            verarbeitet.
          </p>

          <h4 className="pt-2 font-display text-lg font-bold text-foreground">Google Meet</h4>
          <p>
            Wir nutzen Google Meet. Anbieter ist die Google Ireland Limited, Gordon House, Barrow
            Street, Dublin 4, Irland. Details zur Datenverarbeitung entnehmen Sie der
            Datenschutzerklärung von Google:{" "}
            <ExternalLink href="https://policies.google.com/privacy?hl=de">
              https://policies.google.com/privacy?hl=de
            </ExternalLink>
            .
          </p>
          <p>
            Das Unternehmen verfügt über eine Zertifizierung nach dem „EU-US Data Privacy Framework“
            (DPF). Der DPF ist ein Übereinkommen zwischen der Europäischen Union und den USA, der
            die Einhaltung europäischer Datenschutzstandards bei Datenverarbeitungen in den USA
            gewährleisten soll. Jedes nach dem DPF zertifizierte Unternehmen verpflichtet sich,
            diese Datenschutzstandards einzuhalten. Weitere Informationen hierzu erhalten Sie vom
            Anbieter unter folgendem Link:{" "}
            <ExternalLink href="https://www.dataprivacyframework.gov/participant/5780">
              https://www.dataprivacyframework.gov/participant/5780
            </ExternalLink>
            .
          </p>
          <h4 className="font-semibold text-foreground">Auftragsverarbeitung</h4>
          <p>
            Wir haben einen Vertrag über Auftragsverarbeitung (AVV) zur Nutzung des oben genannten
            Dienstes geschlossen. Hierbei handelt es sich um einen datenschutzrechtlich
            vorgeschriebenen Vertrag, der gewährleistet, dass dieser die personenbezogenen Daten
            unserer Websitebesucher nur nach unseren Weisungen und unter Einhaltung der DSGVO
            verarbeitet.
          </p>
        </LegalSection>

        <LegalSection title="6. Eigene Dienste">
          <Subheading>Umgang mit Bewerberdaten</Subheading>
          <p>
            Wir bieten Ihnen die Möglichkeit, sich bei uns zu bewerben (z. B. per E-Mail, postalisch
            oder via Online-Bewerberformular). Im Folgenden informieren wir Sie über Umfang, Zweck
            und Verwendung Ihrer im Rahmen des Bewerbungsprozesses erhobenen personenbezogenen
            Daten. Wir versichern, dass die Erhebung, Verarbeitung und Nutzung Ihrer Daten in
            Übereinstimmung mit geltendem Datenschutzrecht und allen weiteren gesetzlichen
            Bestimmungen erfolgt und Ihre Daten streng vertraulich behandelt werden.
          </p>

          <Subheading>Umfang und Zweck der Datenerhebung</Subheading>
          <p>
            Wenn Sie uns eine Bewerbung zukommen lassen, verarbeiten wir Ihre damit verbundenen
            personenbezogenen Daten (z. B. Kontakt- und Kommunikationsdaten, Bewerbungsunterlagen,
            Notizen im Rahmen von Bewerbungsgesprächen etc.), soweit dies zur Entscheidung über die
            Begründung eines Beschäftigungsverhältnisses erforderlich ist. Rechtsgrundlage hierfür
            ist § 26 BDSG nach deutschem Recht (Anbahnung eines Beschäftigungsverhältnisses), Art. 6
            Abs. 1 lit. b DSGVO (allgemeine Vertragsanbahnung) und – sofern Sie eine Einwilligung
            erteilt haben – Art. 6 Abs. 1 lit. a DSGVO. Die Einwilligung ist jederzeit widerrufbar.
            Ihre personenbezogenen Daten werden innerhalb unseres Unternehmens ausschließlich an
            Personen weitergegeben, die an der Bearbeitung Ihrer Bewerbung beteiligt sind.
          </p>
          <p>
            Sofern die Bewerbung erfolgreich ist, werden die von Ihnen eingereichten Daten auf
            Grundlage von § 26 BDSG und Art. 6 Abs. 1 lit. b DSGVO zum Zwecke der Durchführung des
            Beschäftigungsverhältnisses in unseren Datenverarbeitungssystemen gespeichert.
          </p>

          <Subheading>Aufbewahrungsdauer der Daten</Subheading>
          <p>
            Sofern wir Ihnen kein Stellenangebot machen können, Sie ein Stellenangebot ablehnen oder
            Ihre Bewerbung zurückziehen, behalten wir uns das Recht vor, die von Ihnen übermittelten
            Daten auf Grundlage unserer berechtigten Interessen (Art. 6 Abs. 1 lit. f DSGVO) bis zu 6
            Monate ab der Beendigung des Bewerbungsverfahrens (Ablehnung oder Zurückziehung der
            Bewerbung) bei uns aufzubewahren. Anschließend werden die Daten gelöscht und die
            physischen Bewerbungsunterlagen vernichtet. Die Aufbewahrung dient insbesondere
            Nachweiszwecken im Falle eines Rechtsstreits. Sofern ersichtlich ist, dass die Daten
            nach Ablauf der 6-Monatsfrist erforderlich sein werden (z. B. aufgrund eines drohenden
            oder anhängigen Rechtsstreits), findet eine Löschung erst statt, wenn der Zweck für die
            Aufbewahrung entfällt.
          </p>
          <p>
            Eine längere Aufbewahrung kann außerdem stattfinden, wenn Sie eine entsprechende
            Einwilligung (Art. 6 Abs. 1 lit. a DSGVO) erteilt haben oder wenn gesetzliche
            Aufbewahrungspflichten der Löschung entgegenstehen.
          </p>

          <Subheading>Aufnahme in den Bewerber-Pool</Subheading>
          <p>
            Sofern wir Ihnen kein Stellenangebot machen, besteht ggf. die Möglichkeit, Sie in unseren
            Bewerber-Pool aufzunehmen. Im Falle der Aufnahme werden alle Dokumente und Angaben aus
            der Bewerbung in den Bewerber-Pool übernommen, um Sie im Falle von passenden Vakanzen zu
            kontaktieren.
          </p>
          <p>
            Die Aufnahme in den Bewerber-Pool geschieht ausschließlich auf Grundlage Ihrer
            ausdrücklichen Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Die Abgabe der Einwilligung
            ist freiwillig und steht in keinem Bezug zum laufenden Bewerbungsverfahren. Der
            Betroffene kann seine Einwilligung jederzeit widerrufen. In diesem Falle werden die
            Daten aus dem Bewerber-Pool unwiderruflich gelöscht, sofern keine gesetzlichen
            Aufbewahrungsgründe vorliegen.
          </p>
          <p>
            Die Daten aus dem Bewerber-Pool werden spätestens zwei Jahre nach Erteilung der
            Einwilligung unwiderruflich gelöscht.
          </p>
        </LegalSection>
      </div>
    </main>
  );
}
