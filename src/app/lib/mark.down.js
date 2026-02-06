import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const contentDirectory = path.join(process.cwd(), 'src/app/data')

const fileNameMap = {
    'basic-react': 'Basic.react.data.md',
    'intermediate-react': 'Intermediate.react.data.md',
    'advance-react': 'Advance.react.data.md',
    'super-advance-react': 'Super.advance.react.data.md',
    'context-api-react': 'Context.api.react.data.md',
    'most-asked-react': 'Most.asked.react.data.md',
    'hooks-react': 'Hook.react.data.md',
    'two-liner-react': 'Two.liner.react.data.md',
    'api-with-react': 'Api.react.data.md',
    'probable-react': 'Probable.asked.react.data.md',
    'redux-react': 'Redux.react.data.md',
    'routing-react': 'Routing.react.data.md'
}

export function getMarkdownContent(topic) {
  try {
    const fileName = fileNameMap[topic] || `${topic}.md`
    const fullPath = path.join(contentDirectory, fileName)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)

    return {
      content,
      frontmatter: data
    }
  } catch (error) {
    console.error('Error reading markdown file:', error)
    return null
  }
}

export function getAllTopics() {
  try {
    const files = fs.readdirSync(contentDirectory)
    
    return files
      .filter(file => file.endsWith('.md'))
      .map(file => file.replace('.md', ''))
  } catch (error) {
    console.error('Error reading topics:', error)
    return []
  }
}