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
public class InjuredPerson {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String pesel;
    @OneToOne(cascade = CascadeType.ALL)
    private IdentityDocument identityDocument;
    private String firstName;
    private String lastName;
    private LocalDate dateOfBirth;
    private String placeOfBirth;
    private String phoneNumber;

    @Embedded
    private Address residenceAddress;

    private boolean lastPolishAddressSameAsResidenceAddress;

    private boolean correspondenceAddressSameAsResidenceAddress;

    @Embedded
    private Address lastPolishAddress;

    @OneToOne(cascade = CascadeType.ALL)
    private CorrespondenceAddress correspondenceAddress;
}
