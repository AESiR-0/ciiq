import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create sample certificates
  const certificates = await Promise.all([
    prisma.certificate.create({
      data: {
        studentId: 'VER-2025-0001',
        name: 'John Smith',
        course: 'Certified Ethical Hacker (CEH)',
        issuedAt: new Date('2024-01-15'),
        status: 'VERIFIED',
        certificateUrl: 'https://example.com/certificates/VER-2025-0001.pdf'
      }
    }),
    prisma.certificate.create({
      data: {
        studentId: 'VER-2025-0002',
        name: 'Jane Doe',
        course: 'Certified Information Security Manager (CISM)',
        issuedAt: new Date('2024-01-10'),
        status: 'VERIFIED',
        certificateUrl: 'https://example.com/certificates/VER-2025-0002.pdf'
      }
    }),
    prisma.certificate.create({
      data: {
        studentId: 'PEND-2025-0003',
        name: 'Bob Johnson',
        course: 'Certified Information Systems Security Professional (CISSP)',
        issuedAt: new Date('2024-01-20'),
        status: 'PENDING'
      }
    }),
    prisma.certificate.create({
      data: {
        studentId: 'VER-2025-0004',
        name: 'Alice Brown',
        course: 'CompTIA Security+',
        issuedAt: new Date('2024-01-12'),
        status: 'VERIFIED',
        certificateUrl: 'https://example.com/certificates/VER-2025-0004.pdf'
      }
    }),
    prisma.certificate.create({
      data: {
        studentId: 'VER-2025-0005',
        name: 'Charlie Wilson',
        course: 'Certified Cloud Security Professional (CCSP)',
        issuedAt: new Date('2024-01-08'),
        status: 'VERIFIED',
        certificateUrl: 'https://example.com/certificates/VER-2025-0005.pdf'
      }
    }),
    prisma.certificate.create({
      data: {
        studentId: 'PEND-2025-0006',
        name: 'Diana Lee',
        course: 'Certified Information Systems Auditor (CISA)',
        issuedAt: new Date('2024-01-22'),
        status: 'PENDING'
      }
    }),
    prisma.certificate.create({
      data: {
        studentId: 'VER-2025-0007',
        name: 'Eva Martinez',
        course: 'Certified in Risk and Information Systems Control (CRISC)',
        issuedAt: new Date('2024-01-05'),
        status: 'VERIFIED',
        certificateUrl: 'https://example.com/certificates/VER-2025-0007.pdf'
      }
    }),
    prisma.certificate.create({
      data: {
        studentId: 'VER-2025-0008',
        name: 'Frank Chen',
        course: 'Certified Secure Software Lifecycle Professional (CSSLP)',
        issuedAt: new Date('2024-01-18'),
        status: 'VERIFIED',
        certificateUrl: 'https://example.com/certificates/VER-2025-0008.pdf'
      }
    }),
    prisma.certificate.create({
      data: {
        studentId: 'PEND-2025-0009',
        name: 'Grace Taylor',
        course: 'Certified Information Privacy Professional (CIPP)',
        issuedAt: new Date('2024-01-25'),
        status: 'PENDING'
      }
    }),
    prisma.certificate.create({
      data: {
        studentId: 'VER-2025-0010',
        name: 'Henry Davis',
        course: 'Certified Information Security Manager (CISM)',
        issuedAt: new Date('2024-01-03'),
        status: 'VERIFIED',
        certificateUrl: 'https://example.com/certificates/VER-2025-0010.pdf'
      }
    })
  ]);

  console.log(`✅ Created ${certificates.length} certificates`);

  // Create sample newsletter subscriptions
  const newsletterSubscriptions = await Promise.all([
    prisma.newsletterSubscription.create({
      data: {
        email: 'john.smith@example.com',
        subscribed: true
      }
    }),
    prisma.newsletterSubscription.create({
      data: {
        email: 'jane.doe@example.com',
        subscribed: true
      }
    }),
    prisma.newsletterSubscription.create({
      data: {
        email: 'bob.johnson@example.com',
        subscribed: true
      }
    })
  ]);

  console.log(`✅ Created ${newsletterSubscriptions.length} newsletter subscriptions`);

  // Create sample verification logs
  const verificationLogs = await Promise.all([
    prisma.verificationLog.create({
      data: {
        studentId: 'VER-2025-0001',
        ipAddress: '192.168.1.100',
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        status: 'SUCCESS'
      }
    }),
    prisma.verificationLog.create({
      data: {
        studentId: 'VER-2025-0002',
        ipAddress: '192.168.1.101',
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
        status: 'SUCCESS'
      }
    }),
    prisma.verificationLog.create({
      data: {
        studentId: 'INVALID-123',
        ipAddress: '192.168.1.102',
        userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36',
        status: 'FAILED'
      }
    })
  ]);

  console.log(`✅ Created ${verificationLogs.length} verification logs`);

  console.log('🎉 Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
