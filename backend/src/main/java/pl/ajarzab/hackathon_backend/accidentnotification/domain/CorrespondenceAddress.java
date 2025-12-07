package pl.ajarzab.hackathon_backend.accidentnotification.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CorrespondenceAddress {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Enumerated(EnumType.STRING)
    private CorrespondenceAddressType type;

    @Embedded
    private Address standardAddress;

    private String posteRestanteOfficeName;
    private String poBoxNumber;
}
