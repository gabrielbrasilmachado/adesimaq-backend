import 'dotenv/config'
import { app } from './app'
import { AppDataSource } from './shared/database/data-source'

const PORT = process.env.PORT || 3333

const startServer = async (): Promise<void> => {
  try {
    await AppDataSource.initialize()

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  } catch (error) {
    console.error('Failed to initialize the database connection.', error)
    process.exit(1)
  }
}

void startServer()
