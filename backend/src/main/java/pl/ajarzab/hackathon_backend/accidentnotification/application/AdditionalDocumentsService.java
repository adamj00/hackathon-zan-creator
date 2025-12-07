package pl.ajarzab.hackathon_backend.accidentnotification.application;

import org.springframework.stereotype.Service;
import pl.ajarzab.hackathon_backend.accidentnotification.domain.AccidentNotification;
import pl.ajarzab.hackathon_backend.accidentnotification.domain.AdditionalDocumentCode;

import java.util.ArrayList;
import java.util.List;

@Service
public class AdditionalDocumentsService {

    public List<AdditionalDocumentView> calculateFor(AccidentNotification notification) {
        List<AdditionalDocumentView> documents = new ArrayList<>();

        // 1) BUSINESS_ACTIVITY_PROOF
        if (notification.accidentHappenedDuringWork() && !notification.hasBusinessProofAttached()) {
            documents.add(new AdditionalDocumentView(
                    AdditionalDocumentCode.BUSINESS_ACTIVITY_PROOF,
                    "Dokumenty potwierdzające wykonywanie czynności związanych z działalnością",
                    "Np. kopie umów, faktur, zleceń wykonania usługi.",
                    "Podałeś, że wypadek zdarzył się podczas wykonywania czynności w ramach działalności – ZUS wymaga dokumentów potwierdzających te czynności.",
                    true
            ));
        }

        // 2) BUSINESS_LICENSE
        if (notification.businessMayRequireLicense() && !notification.hasBusinessLicenseInfo()) {
            documents.add(new AdditionalDocumentView(
                    AdditionalDocumentCode.BUSINESS_LICENSE,
                    "Kopia licencji lub koncesji",
                    "Jeśli do prowadzenia Twojej działalności wymagana jest licencja lub koncesja.",
                    "Rodzaj prowadzonej działalności może wymagać licencji lub koncesji. ZUS może poprosić o potwierdzenie jej posiadania.",
                    false
            ));
        }

        // 3) HOSPITAL_CARD
        if (notification.injuryPresent() && notification.medicalHelpInHospital()) {
            documents.add(new AdditionalDocumentView(
                    AdditionalDocumentCode.HOSPITAL_CARD,
                    "Kopia karty informacyjnej ze szpitala",
                    "Dokument z placówki medycznej opisujący przebieg leczenia lub hospitalizacji.",
                    "Podałeś, że udzielono Ci pomocy medycznej lub byłeś hospitalizowany. ZUS potrzebuje dokumentacji potwierdzającej uraz i leczenie.",
                    true
            ));
        }

        // 4) MEDICAL_DOCUMENTATION
        if (notification.medicalHelpOutsideHospital()) {
            documents.add(new AdditionalDocumentView(
                    AdditionalDocumentCode.MEDICAL_DOCUMENTATION,
                    "Dokumenty dotyczące udzielonej pierwszej pomocy medycznej",
                    "Np. zaświadczenia lub dokumentacja z poradni, SOR lub innej placówki ochrony zdrowia.",
                    "Podałeś, że otrzymałeś pomoc medyczną. ZUS może potrzebować dodatkowej dokumentacji potwierdzającej uraz.",
                    false
            ));
        }

        // 5) POLICE_NOTE
        if (notification.isTrafficAccident()) {
            documents.add(new AdditionalDocumentView(
                    AdditionalDocumentCode.POLICE_NOTE,
                    "Notatka służbowa policji drogowej",
                    "Dokument sporządzony przez policję w związku ze zdarzeniem drogowym.",
                    "Podałeś, że wypadek miał charakter komunikacyjny. Notatka policji jest ważnym dowodem w sprawie.",
                    true
            ));
        }

        // 6) PROSECUTOR_DECISION
        if (notification.hasProsecutorCase() && !notification.hasProsecutorDocumentsAttached()) {
            documents.add(new AdditionalDocumentView(
                    AdditionalDocumentCode.PROSECUTOR_DECISION,
                    "Kopia postanowienia prokuratury",
                    "Postanowienie o wszczęciu, zawieszeniu lub umorzeniu postępowania.",
                    "Podałeś, że w sprawie wypadku prowadzone jest postępowanie przez prokuraturę. ZUS może poprosić o dokumenty z tej sprawy.",
                    false
            ));
        }

        // 7) ACCIDENT_CARD_RIGHT_PROOF
        if (notification.isReportedByRepresentative() && !notification.hasPowerOfAttorneyAttached()) {
            documents.add(new AdditionalDocumentView(
                    AdditionalDocumentCode.ACCIDENT_CARD_RIGHT_PROOF,
                    "Dokumenty potwierdzające prawo do sporządzenia karty wypadku",
                    "Np. pełnomocnictwo, skrócony odpis aktu urodzenia lub aktu małżeństwa przy wypadku śmiertelnym.",
                    "Zgłoszenie składa inna osoba niż poszkodowany. ZUS wymaga dokumentów potwierdzających prawo do reprezentowania poszkodowanego.",
                    true
            ));
        }

        // 8) DEATH_STATS_CARD
        if (notification.isFatalAccident()) {
            documents.add(new AdditionalDocumentView(
                    AdditionalDocumentCode.DEATH_STATS_CARD,
                    "Statystyczna karta zgonu lub zaświadczenie lekarskie o przyczynie zgonu",
                    "Dokument potwierdzający przyczynę zgonu wymagany przy wypadkach śmiertelnych.",
                    "W zgłoszeniu wskazano, że wypadek miał skutek śmiertelny. ZUS wymaga dokumentu potwierdzającego przyczynę zgonu.",
                    true
            ));
        }

        return documents;
    }
}

