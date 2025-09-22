# AgenSight

AI-powered pathology analysis and clinical trial matching for precision medicine. Accelerate research and improve patient outcomes with cutting-edge technology.

## Features

- **Pathology Analyzer**: Upload pathology images for AI-powered analysis including cancer detection, biomarker identification, and treatment response prediction
- **Trial Matcher**: Find relevant clinical trials based on patient characteristics, biomarkers, and medical conditions
- **Research Challenges**: Participate in cutting-edge research challenges and hackathons to advance AI in healthcare
- **Comprehensive API**: RESTful APIs for analysis, trials, and challenge management

## Tech Stack

- **Framework**: Next.js 14 (App Router) + TypeScript
- **Styling**: Tailwind CSS + shadcn/ui + Lucide React
- **State Management**: Zustand
- **Validation**: Zod
- **Database**: Prisma + SQLite
- **Testing**: Vitest (unit) + Playwright (e2e)
- **Linting**: ESLint + Prettier

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd agensight
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```env
ML_PROVIDER=mock
ML_API_URL=
ML_API_KEY=
TRIALS_PROVIDER=ctgov
CTS_API_BASE=
CTS_API_KEY=
NEXT_PUBLIC_TRIAL_MATCHER_EMBED_URL=
NEXT_PUBLIC_SITE_NAME=AgenSight
DATABASE_URL="file:./prisma/dev.db"
```

4. Set up the database:
```bash
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
```

5. Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

### Required
- `DATABASE_URL`: SQLite database connection string
- `NEXT_PUBLIC_SITE_NAME`: Site name (default: AgenSight)

### Optional
- `ML_PROVIDER`: ML service provider (`mock` or `http`)
- `ML_API_URL`: ML API endpoint URL
- `ML_API_KEY`: ML API authentication key
- `TRIALS_PROVIDER`: Trials data provider (`ctgov` or `cts`)
- `CTS_API_BASE`: NCI CTS API base URL
- `CTS_API_KEY`: NCI CTS API key
- `NEXT_PUBLIC_TRIAL_MATCHER_EMBED_URL`: Embedded trial matcher URL

## API Endpoints

### Pathology Analysis
- `POST /api/analyze` - Analyze pathology images
  - Accepts: `multipart/form-data` with image files
  - Returns: Array of `ImageAnalysis` objects

### Clinical Trials
- `POST /api/trials` - Search clinical trials
  - Accepts: `TrialsQuery` object
  - Returns: Array of `TrialSummary` objects

### Challenges
- `POST /api/challenges/[slug]/register` - Register for challenge
- `POST /api/challenges/[slug]/submit` - Submit solution
- `GET /api/challenges/[slug]/calendar.ics` - Download challenge calendar

### Contact
- `POST /api/contact` - Send contact message

## Database Schema

### Challenge
- `id`: Unique identifier
- `slug`: URL-friendly identifier
- `title`: Challenge name
- `status`: Current status (Open, Closed, Upcoming)
- `startAt`: Start date
- `endAt`: End date
- `prize`: Prize amount/description

### Registration
- `id`: Unique identifier
- `challengeId`: Reference to challenge
- `name`: Participant name
- `email`: Participant email
- `org`: Organization
- `createdAt`: Registration timestamp

### Submission
- `id`: Unique identifier
- `challengeId`: Reference to challenge
- `team`: Team name
- `email`: Contact email
- `githubUrl`: GitHub repository URL
- `notes`: Additional notes
- `zipPath`: Path to submitted ZIP file
- `createdAt`: Submission timestamp

## Testing

### Unit Tests
```bash
npm run test
```

### End-to-End Tests
```bash
npm run test:e2e
```

### Link Integrity Check
```bash
npm run check:links
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm run test` - Run unit tests
- `npm run test:e2e` - Run e2e tests
- `npm run check:links` - Check for broken links
- `npm run prisma:generate` - Generate Prisma client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:seed` - Seed database with initial data

## Deployment

### Vercel (Recommended)
1. Connect your repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms
1. Build the application: `npm run build`
2. Start the production server: `npm run start`
3. Ensure environment variables are set
4. Run database migrations: `npm run prisma:migrate`

## Trial Matcher Configuration

### Native Mode (Default)
The trial matcher uses ClinicalTrials.gov API by default. No additional configuration required.

### Embedded Mode
To use an embedded trial matcher interface:

1. Set `NEXT_PUBLIC_TRIAL_MATCHER_EMBED_URL` in your environment
2. The embedded iframe will be displayed in the "Embedded UI" tab
3. Any `api=` parameters will be forwarded to the embedded URL

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support, email support@agensight.com or visit our [contact page](https://agensight.com/contact).

## Acknowledgments

- ClinicalTrials.gov for providing trial data
- The open-source community for amazing tools and libraries
- Healthcare professionals and researchers advancing precision medicine