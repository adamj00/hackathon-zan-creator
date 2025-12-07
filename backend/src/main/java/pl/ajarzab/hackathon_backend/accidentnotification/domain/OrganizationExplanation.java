package pl.ajarzab.hackathon_backend.accidentnotification.domain;

import jakarta.persistence.Embeddable;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Embeddable
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrganizationExplanation {
    private Boolean usedBelaying;
    private Boolean jobCanBeDoneAlone;
    private Boolean jobShouldBeDoneByTwoPeople;
}


