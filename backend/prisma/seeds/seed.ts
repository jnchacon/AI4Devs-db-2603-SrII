import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // 1. Create a Company
  const company = await prisma.company.create({
    data: {
      name: 'Tech Corp',
      description: 'A leading technology company.',
    },
  });

  // 2. Create an Employee
  const employee = await prisma.employee.create({
    data: {
      companyId: company.id,
      name: 'Jane Doe',
      email: 'jane.doe@techcorp.com',
      role: 'HR Manager',
      isActive: true,
    },
  });

  // 3. Create Interview Types
  const hrType = await prisma.interviewType.create({
    data: { name: 'HR Screening', description: 'Initial screening with HR.' },
  });
  const techType = await prisma.interviewType.create({
    data: { name: 'Technical Interview', description: 'Technical assessment.' },
  });

  // 4. Create an Interview Flow with Steps
  const flow = await prisma.interviewFlow.create({
    data: {
      description: 'Standard Software Engineer Flow',
      steps: {
        create: [
          { name: 'Initial Call', orderIndex: 1, interviewTypeId: hrType.id },
          { name: 'Technical Test', orderIndex: 2, interviewTypeId: techType.id },
        ],
      },
    },
  });

  // 5. Create a Position
  const position = await prisma.position.create({
    data: {
      companyId: company.id,
      interviewFlowId: flow.id,
      title: 'Senior Frontend Developer',
      description: 'Looking for an experienced React developer.',
      status: 'OPEN',
      isVisible: true,
      location: 'Remote',
      employmentType: 'FULL_TIME',
    },
  });

  // 6. Create a Candidate
  const candidate = await prisma.candidate.create({
    data: {
      firstName: 'John',
      lastName: 'Smith',
      email: 'john.smith@example.com',
      phone: '+1234567890',
      address: '123 Main St',
    },
  });

  // 7. Create an Application
  const application = await prisma.application.create({
    data: {
      positionId: position.id,
      candidateId: candidate.id,
      status: 'IN_PROGRESS',
    },
  });

  // 8. Create an Interview
  const firstStep = await prisma.interviewStep.findFirst({
    where: { interviewFlowId: flow.id, orderIndex: 1 },
  });

  if (firstStep) {
    await prisma.interview.create({
      data: {
        applicationId: application.id,
        interviewStepId: firstStep.id,
        employeeId: employee.id,
        interviewDate: new Date(),
        result: 'PASSED',
        score: 85,
        notes: 'Good communication skills.',
      },
    });
  }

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
