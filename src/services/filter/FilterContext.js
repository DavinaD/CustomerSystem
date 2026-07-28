import {
  KeywordFilter,
  IndustryFilter,
  LevelFilter,
  StatusFilter,
  DateRangeFilter,
} from './strategies'

/**
 * FilterContext：持有多个策略并依次调用，返回过滤结果
 */
export class FilterContext {
  constructor(strategies = []) {
    this.strategies =
      strategies.length > 0
        ? strategies
        : [
            new KeywordFilter(),
            new IndustryFilter(),
            new LevelFilter(),
            new StatusFilter(),
            new DateRangeFilter(),
          ]
  }

  apply(data, criteria) {
    return this.strategies.reduce(
      (acc, strategy) => strategy.apply(acc, criteria),
      data,
    )
  }
}

export const filterContext = new FilterContext()
