-- CreateTable
CREATE TABLE "ProfileField" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "bio" TEXT,
    "phone" TEXT,
    "weight" DOUBLE PRECISION,
    "height" DOUBLE PRECISION,
    "nationality" TEXT,
    "gender" TEXT,
    "city" TEXT,
    "country" TEXT,
    "zodiac" TEXT,
    "hobby" TEXT,
    "profession" TEXT,
    "subscription" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ProfileField_pkey" PRIMARY KEY ("id")
);
