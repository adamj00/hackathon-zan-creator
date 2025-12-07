package pl.ajarzab.hackathon_backend.accidentnotification.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MachineExplanation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Boolean usedMachine;

    // Dane maszyny (jeśli usedMachine == true)
    private String name;
    private String type;
    private LocalDate productionDate;
    private Boolean workingProperly;
    private Boolean usedAccordingToManual;
    private Boolean hasCertificate;
    private Boolean registeredAsFixedAsset;

    @Column(length = 2000)
    private String usageDescription;
}

