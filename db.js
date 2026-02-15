const initialData = {
    field: {
        id: "1",
        name: "Stade Cheikh Anta Diop",
        location: "Dakar, Avenue Cheikh Anta Diop",
        price: "25000",
        unit: "FCFA / heure",
        whatsappNumber: "221770000000",
        image: "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
    },
    reservations: [],
    schedule: Array.from({ length: 9 }, (_, i) => ({
        time: `${16 + i}h`, // 16h to 24h
        status: 'available' // This is just a base availability, real availability is checked against reservations
    }))
};

class Database {
    constructor() {
        this.key = 'foot_reservation_db';
        this.init();
    }

    init() {
        if (!localStorage.getItem(this.key)) {
            localStorage.setItem(this.key, JSON.stringify(initialData));
        }
    }

    read() {
        return JSON.parse(localStorage.getItem(this.key));
    }

    write(data) {
        localStorage.setItem(this.key, JSON.stringify(data));
    }

    reset() {
        localStorage.setItem(this.key, JSON.stringify(initialData));
    }

    // API Methods
    async getField() {
        return new Promise(resolve => {
            setTimeout(() => {
                resolve(this.read().field);
            }, 300);
        });
    }

    async getReservations() {
        return new Promise(resolve => {
            setTimeout(() => {
                resolve(this.read().reservations);
            }, 300);
        });
    }

    async createReservation(reservation) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const data = this.read();

                // Double check availability
                const isTaken = data.reservations.some(r =>
                    r.date === reservation.date &&
                    r.time === reservation.time &&
                    r.status !== 'rejected' &&
                    r.status !== 'cancelled'
                );

                if (isTaken) {
                    reject('Créneau déjà réservé');
                    return;
                }

                const newReservation = {
                    id: Date.now().toString(),
                    createdAt: new Date().toISOString(),
                    status: 'pending',
                    ...reservation
                };

                data.reservations.push(newReservation);
                this.write(data);
                resolve(newReservation);
            }, 500);
        });
    }

    async updateReservationStatus(id, status) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const data = this.read();
                const index = data.reservations.findIndex(r => r.id === id);

                if (index === -1) {
                    reject('Réservation non trouvée');
                    return;
                }

                data.reservations[index].status = status;
                this.write(data);
                resolve(data.reservations[index]);
            }, 300);
        });
    }

    async deleteReservation(id) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const data = this.read();
                data.reservations = data.reservations.filter(r => r.id !== id);
                this.write(data);
                resolve({ success: true });
            }, 300);
        });
    }
}

// Expose global instance
window.db = new Database();
