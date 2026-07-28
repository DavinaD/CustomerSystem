import { FilterStrategy } from './FilterStrategy'

export class KeywordFilter extends FilterStrategy {
  apply(data, criteria) {
    const keyword = (criteria.keyword || '').trim().toLowerCase()
    if (!keyword) return data
    return data.filter(
      (item) =>
        (item.name || '').toLowerCase().includes(keyword) ||
        (item.phone || '').includes(keyword) ||
        (item.contact || '').toLowerCase().includes(keyword),
    )
  }
}

export class IndustryFilter extends FilterStrategy {
  apply(data, criteria) {
    if (!criteria.industry) return data
    return data.filter((item) => item.industry === criteria.industry)
  }
}

export class LevelFilter extends FilterStrategy {
  apply(data, criteria) {
    if (!criteria.level) return data
    return data.filter((item) => item.level === criteria.level)
  }
}

export class StatusFilter extends FilterStrategy {
  apply(data, criteria) {
    if (!criteria.status) return data
    return data.filter((item) => item.status === criteria.status)
  }
}

export class DateRangeFilter extends FilterStrategy {
  apply(data, criteria) {
    const range = criteria.dateRange
    if (!range || range.length !== 2) return data
    const [start, end] = range
    const startTs = new Date(start).getTime()
    const endTs = new Date(end).getTime() + 24 * 60 * 60 * 1000 - 1
    return data.filter((item) => {
      const ts = new Date(item.createdAt).getTime()
      return ts >= startTs && ts <= endTs
    })
  }
}
