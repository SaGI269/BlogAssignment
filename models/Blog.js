import { ObjectId } from 'mongodb'

export default class Blog {
  constructor(title, description, slug, author, tags, content) {
    this.title = title
    this.description = description
    this.slug = slug
    this.author = author
    this.tags = tags
    this.content = content
    this.createdAt = new Date()
    this.updatedAt = new Date()
  }
}
