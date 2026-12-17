CREATE TABLE "client_leads" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" varchar(80) NOT NULL,
	"mobile" varchar(20) NOT NULL,
	"looking_for" varchar(80) NOT NULL,
	"location" varchar(120) NOT NULL,
	"project_type" varchar(80) NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
