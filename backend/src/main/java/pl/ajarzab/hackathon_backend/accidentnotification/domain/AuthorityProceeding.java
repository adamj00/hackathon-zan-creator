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
public class AuthorityProceeding {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    private AuthorityType authorityType;

    private String authorityName;

    @Embedded
    private Address authorityAddress;

    private String caseNumber;

    @Enumerated(EnumType.STRING)
    private ProceedingStatus status;

    @ManyToOne
    @JoinColumn(name = "explanation_id")
    private AccidentExplanation explanation;
}

