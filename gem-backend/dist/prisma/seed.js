"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = require("bcrypt");
const prisma = new client_1.PrismaClient();
async function main() {
    await prisma.payment.deleteMany();
    await prisma.additionalCost.deleteMany();
    await prisma.sale.deleteMany();
    await prisma.gem.deleteMany();
    await prisma.trip.deleteMany();
    await prisma.user.deleteMany();
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const user = await prisma.user.create({
        data: {
            username: 'admin',
            password: hashedPassword,
        },
    });
    const userId = user.id;
    const trip1 = await prisma.trip.create({
        data: {
            name: 'Burma Expedition 2025',
            location: 'Mogok, Myanmar',
            startDate: new Date('2025-01-01'),
            endDate: new Date('2025-01-20'),
        },
    });
    const trip2 = await prisma.trip.create({
        data: {
            name: 'Sri Lanka Sourcing 2025',
            location: 'Ratnapura, Sri Lanka',
            startDate: new Date('2025-02-15'),
            endDate: new Date('2025-02-28'),
        },
    });
    const gem1 = await prisma.gem.create({
        data: {
            name: 'Royal Blue Sapphire',
            code: 'S-001',
            type: 'Sapphire',
            weight: 3.45,
            color: 'Royal Blue',
            purchasePrice: 12000,
            purchaseDate: new Date('2025-01-10'),
            status: client_1.GemStatus.SOLD,
            location: 'Dubai Safe Box',
            acquisitionType: 'BOUGHT',
            partnershipType: 'NONE',
            myPercentage: 100,
            userId,
            images: ['https://images.unsplash.com/photo-1626330335032-9cb7708112f8?q=80&w=800&auto=format&fit=crop'],
        },
    });
    const gem2 = await prisma.gem.create({
        data: {
            name: 'Pigeon Blood Ruby',
            code: 'R-002',
            type: 'Ruby',
            weight: 1.2,
            color: 'Pigeon Blood Red',
            purchasePrice: 8000,
            purchaseDate: new Date('2025-01-12'),
            status: client_1.GemStatus.AVAILABLE,
            location: 'Bangkok Office',
            acquisitionType: 'BOUGHT',
            partnershipType: 'PARTNERED',
            myPercentage: 50,
            userId,
            images: ['https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=800&auto=format&fit=crop'],
        },
    });
    const gem3 = await prisma.gem.create({
        data: {
            name: 'Vibrant Emerald',
            code: 'E-003',
            type: 'Emerald',
            weight: 2.15,
            color: 'Deep Green',
            purchasePrice: 5000,
            purchaseDate: new Date('2025-02-20'),
            status: client_1.GemStatus.AVAILABLE,
            location: 'London Showroom',
            acquisitionType: 'CONSIGNMENT',
            ownerName: 'Mr. Zahir',
            partnershipType: 'NONE',
            myPercentage: 100,
            userId,
            images: ['https://images.unsplash.com/photo-1617043743559-51636a056a28?q=80&w=800&auto=format&fit=crop'],
        },
    });
    const sale1 = await prisma.sale.create({
        data: {
            gemId: gem1.id,
            soldPrice: 18000,
            soldDate: new Date('2025-01-25'),
            buyerName: 'John Doe Precious Gems',
            buyerContact: '+971 50 123 4567',
            paymentStatus: client_1.PaymentStatus.PARTIAL,
            tripId: trip1.id,
        },
    });
    await prisma.payment.create({
        data: {
            saleId: sale1.id,
            amount: 10000,
            paymentDate: new Date('2025-01-25'),
        },
    });
    await prisma.additionalCost.create({
        data: {
            saleId: sale1.id,
            type: client_1.CostType.CERTIFICATE,
            amount: 250,
            notes: 'GIA Certification',
        },
    });
    await prisma.additionalCost.create({
        data: {
            saleId: sale1.id,
            type: client_1.CostType.TRAVEL,
            amount: 500,
            notes: 'Shipping to buyer',
        },
    });
    console.log('Database seeded successfully!');
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map