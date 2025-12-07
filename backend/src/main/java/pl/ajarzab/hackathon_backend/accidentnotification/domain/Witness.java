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
public class Witness {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String firstName;
    private String lastName;

    @Embedded
    private Address address;

    private String phoneNumber;

    @ManyToOne
    @JoinColumn(name = "accident_notification_id")
    private AccidentNotification accidentNotification;

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Witness)) return false;
        Witness witness = (Witness) o;
        return id != null && id.equals(witness.id);
    }

    @Override
    public int hashCode() {
        return id != null ? id.hashCode() : 0;
    }
}
