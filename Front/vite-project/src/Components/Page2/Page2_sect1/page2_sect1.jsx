import css from './page2_sect1.module.scss'

export default function Page2_sect1() {
  const heading = 'Our Menu'

  return (
    <section className={css.masthead}>
      <div className={css.center}>
        <h1>{heading}</h1>
      </div>
    </section>
  )
}
