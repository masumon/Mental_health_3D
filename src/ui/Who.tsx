import type { AgeId } from '../body/picture.mjs';
import { BODY } from '../content';
import type { useSex } from './useInside';

type Sex = ReturnType<typeof useSex>;
const SEXES = [
  ['man', 'পুরুষ'],
  ['woman', 'নারী'],
] as const;

/** Whose body it is: the age, and beside it a man or a woman, both named. A child's body, or a way that sets its own, is not asked. */
export const Who = ({ age, setAge, sex, setSex }: { age: AgeId; setAge: (id: AgeId) => void; sex?: Sex[0]; setSex: Sex[1] }) => (
  <>
    <div className="spots ages" role="group" aria-label="কোন বয়স">
      {BODY.ages.map((a) => (
        <button key={a.id} aria-pressed={a.id === age} onClick={() => setAge(a.id)}>
          {a.name}
        </button>
      ))}
    </div>
    {sex && age !== 'child' && (
      <div className="spots" role="group" aria-label="কার শরীর">
        {SEXES.map(([id, name]) => (
          <button key={id} aria-pressed={sex === id} onClick={() => setSex(id)}>
            {name}
          </button>
        ))}
      </div>
    )}
  </>
);
