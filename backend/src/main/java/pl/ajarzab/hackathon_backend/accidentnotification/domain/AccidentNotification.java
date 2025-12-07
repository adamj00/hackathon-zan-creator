package pl.ajarzab.hackathon_backend.accidentnotification.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AccidentNotification {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    private NotificationStatus status;
    private LocalDateTime createdAt;
    private LocalDateTime submittedAt;

    @OneToOne(cascade = CascadeType.ALL)
    private InjuredPerson injuredPerson;
    @OneToOne(cascade = CascadeType.ALL)
    private BusinessInfo businessInfo;
    @OneToOne(cascade = CascadeType.ALL)
    private Reporter reporter;
    @OneToOne(cascade = CascadeType.ALL)
    private AccidentDetails accidentDetails = new AccidentDetails();

    @OneToOne(cascade = CascadeType.ALL)
    private AccidentExplanation explanation;

    @OneToMany(mappedBy = "accidentNotification", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    private List<Witness> witnesses = new ArrayList<>();

    private boolean witnessMarked;
    private boolean machineMarked;

    public void addWitness(Witness witness) {
        witness.setAccidentNotification(this);
        witnesses.add(witness);
    }

    public void markWitness() {
        this.witnessMarked = true;
    }

    public void markMachine() {

        this.machineMarked = true;
    }

    public void updateWitness(Long witnessId, Witness updated) {
        for (int i = 0; i < witnesses.size(); i++) {
            Witness w = witnesses.get(i);
            if (w.getId() != null && w.getId().equals(witnessId)) {
                updated.setId(witnessId);
                updated.setAccidentNotification(this);
                witnesses.set(i, updated);
                return;
            }
        }
        throw new IllegalArgumentException("Witness not found");
    }

    public void removeWitness(Long witnessId) {
        witnesses.removeIf(w -> w.getId() != null && w.getId().equals(witnessId));
    }

    public Witness getWitness(Long witnessId) {
        return witnesses.stream()
                .filter(w -> w.getId() != null && w.getId().equals(witnessId))
                .findFirst()
                .orElseThrow(() -> new IllegalArgumentException("Witness not found"));
    }

    public void submit() {
        if (this.status == NotificationStatus.SUBMITTED) {
            throw new IllegalStateException("Notification has already been submitted");
        }
        this.status = NotificationStatus.SUBMITTED;
        this.submittedAt = LocalDateTime.now();
    }

    public void saveDraft() {
        if (this.status == NotificationStatus.SUBMITTED) {
            throw new IllegalStateException("Cannot save as draft - notification has already been submitted");
        }
        this.status = NotificationStatus.DRAFT;
    }

    // Domain methods for additional documents logic
    public boolean accidentHappenedDuringWork() {
        // Zakładamy że wypadek był podczas pracy jeśli są podane szczegóły wypadku
        return accidentDetails != null && accidentDetails.getPlaceDescription() != null && !accidentDetails.getPlaceDescription().isEmpty();
    }

    public boolean hasBusinessProofAttached() {
        // TODO: W przyszłości można dodać pole na załączniki
        return false;
    }

    public boolean businessMayRequireLicense() {
        // TODO: W przyszłości można dodać pole z branżą/PKD i sprawdzać czy wymaga licencji
        // Na razie zakładamy że nie wymaga
        return false;
    }

    public boolean hasBusinessLicenseInfo() {
        // TODO: W przyszłości można dodać pole na informacje o licencji
        return false;
    }

    public boolean injuryPresent() {
        return accidentDetails != null
            && accidentDetails.getInjuriesDescription() != null
            && !accidentDetails.getInjuriesDescription().isEmpty();
    }

    public boolean medicalHelpReceived() {
        return accidentDetails != null
            && accidentDetails.getMedicalHelp() != null
            && accidentDetails.getMedicalHelp().isProvided();
    }

    public boolean medicalHelpInHospital() {
        return medicalHelpReceived()
            && accidentDetails.getMedicalHelp().getFacilityName() != null
            && (accidentDetails.getMedicalHelp().getFacilityName().toLowerCase().contains("szpital")
                || accidentDetails.getMedicalHelp().getFacilityName().toLowerCase().contains("hospital"));
    }

    public boolean medicalHelpOutsideHospital() {
        return medicalHelpReceived() && !medicalHelpInHospital();
    }

    public boolean isTrafficAccident() {
        return accidentDetails != null
            && accidentDetails.getCircumstancesDescription() != null
            && (accidentDetails.getCircumstancesDescription().toLowerCase().contains("drogo")
                || accidentDetails.getCircumstancesDescription().toLowerCase().contains("pojazd")
                || accidentDetails.getCircumstancesDescription().toLowerCase().contains("samochód")
                || accidentDetails.getCircumstancesDescription().toLowerCase().contains("komunikacy"));
    }

    public boolean hasProsecutorCase() {
        return accidentDetails != null
            && accidentDetails.getProceeding() != null
            && accidentDetails.getProceeding().getAuthorityType() == AuthorityType.PROSECUTOR;
    }

    public boolean hasProsecutorDocumentsAttached() {
        // TODO: W przyszłości można dodać pole na załączniki
        return false;
    }

    public boolean isReportedByRepresentative() {
        return reporter != null && reporter.getType() == ReporterType.ATTORNEY;
    }

    public boolean hasPowerOfAttorneyAttached() {
        // TODO: W przyszłości można dodać pole na załączniki
        return false;
    }

    public boolean isFatalAccident() {
        return accidentDetails != null
            && accidentDetails.getInjuriesDescription() != null
            && (accidentDetails.getInjuriesDescription().toLowerCase().contains("śmier")
                || accidentDetails.getInjuriesDescription().toLowerCase().contains("zgon")
                || accidentDetails.getInjuriesDescription().toLowerCase().contains("fatal"));
    }
}
