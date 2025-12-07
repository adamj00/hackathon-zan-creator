package pl.ajarzab.hackathon_backend.accidentnotification.domain;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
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
public class MachineInvolved {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String type;
    private LocalDate productionDate;
    private boolean workingProperly;
    private boolean usedAccordingToManual;
    private boolean hasCertificate;
    private boolean registeredAsFixedAsset;
    private String usageDescription;
}
