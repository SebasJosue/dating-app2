-- CreateTable
CREATE TABLE "MusicPreference" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "genre" TEXT NOT NULL,
    "artist" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "MusicPreference_pkey" PRIMARY KEY ("id")
);
