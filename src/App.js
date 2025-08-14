import { MinusIcon, PlusIcon, GiftIcon } from '@heroicons/react/24/solid'
import { useReducer } from 'react'

function reducer(count, action) {
  switch (action.type) {
    case 'increment':
      return count + 1
    case 'reset':
      return 0
    case 'decrement':
      if (count == -10) {
        console.warn('Hata')
        alert('-10 un altına inecek dikkat!')
      }
      return count - 1
  }
}

export default function CountUp() {
  const [count, dispatch] = useReducer(reducer, 0)

  return (
    <div className="text-center p-8">
      <h3
        className={`text-lg font-semibold text-gray-900
        ${count == 5 ? 'animate-pulse' : null}
       ${count < 0 ? 'text-red-600' : count > 10 ? 'text-green-600' : null}`}
      >
        Şu anki sayı... {count}
      </h3>
      <div className="mt-6 gap-x-2 group">
        <button
          onClick={() => dispatch({ type: 'decrement' })}
          className="inline-flex items-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600
          focus:scale-110 transition-transform
          focus:shadow-lg duration-200
          focus-visible:ring-4
            group-hover:bg-yellow-400"
        >
          <MinusIcon className="-ml-0.5 mr-1.5 h-5 w-5" />
        </button>
        <button
          onClick={() => dispatch({ type: 'increment' })}
          className="inline-flex items-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600
          focus:scale-110 transition-transform
          focus:shadow-lg duration-200
           group-hover:bg-red-400
           focus-visible:ring-4
          "
          disabled={count > 10}
        >
          <PlusIcon className="-ml-0.5 mr-1.5 h-5 w-5" />
        </button>
        <button
          onClick={() => dispatch({ type: 'reset' })}
          className={`inline-flex items-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600
          focus-visible:ring-4
          group-hover:bg-fuchsia-500
          ${count == 0 ? 'opacity-50 cursor-not-allowed' : null} `}
          disabled={count == 0}
        >
          <GiftIcon className="-ml-0.5 mr-1.5 h-5 w-5" /> Reset
        </button>
      </div>
    </div>
  )
}
