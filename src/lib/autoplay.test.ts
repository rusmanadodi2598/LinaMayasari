/**
 * @file      src/lib/autoplay.test.ts
 * @for       Menguji pemicu autoplay pada interaksi pertama.
 * @uses      Vitest, src/lib/autoplay.ts
 * @reason    Autoplay hanya boleh terpicu sekali oleh gesture pengguna.
 * @author    Dodi Rusmana <rusmanadodi@kentangtech.com>
 * @layer     test
 * @stability experimental
 * @since     2026-12-08
 */
import { describe, expect, it, vi } from 'vitest'
import { armAutoplay } from './autoplay'

describe('armAutoplay', () => {
  it('memanggil sekali pada gesture pertama', () => {
    const target = new EventTarget()
    const onTrigger = vi.fn()
    armAutoplay(target, onTrigger)
    target.dispatchEvent(new Event('click'))
    target.dispatchEvent(new Event('click'))
    target.dispatchEvent(new Event('keydown'))
    expect(onTrigger).toHaveBeenCalledTimes(1)
  })

  it('memicu lewat keyboard dan klik', () => {
    const keyboard = new EventTarget()
    const onKeyboard = vi.fn()
    armAutoplay(keyboard, onKeyboard)
    keyboard.dispatchEvent(new Event('keydown'))
    expect(onKeyboard).toHaveBeenCalledTimes(1)

    const pointer = new EventTarget()
    const onPointer = vi.fn()
    armAutoplay(pointer, onPointer)
    pointer.dispatchEvent(new Event('click'))
    expect(onPointer).toHaveBeenCalledTimes(1)
  })

  it('pointerdown dan touchstart tidak memicu (bukan aktivasi audio yang diandalkan)', () => {
    const target = new EventTarget()
    const onTrigger = vi.fn()
    armAutoplay(target, onTrigger)
    target.dispatchEvent(new Event('pointerdown'))
    target.dispatchEvent(new Event('touchstart'))
    expect(onTrigger).not.toHaveBeenCalled()
  })

  it('tidak memanggil apa pun sebelum ada gesture', () => {
    const target = new EventTarget()
    const onTrigger = vi.fn()
    armAutoplay(target, onTrigger)
    expect(onTrigger).not.toHaveBeenCalled()
  })

  it('cleanup membatalkan pemicu', () => {
    const target = new EventTarget()
    const onTrigger = vi.fn()
    const cleanup = armAutoplay(target, onTrigger)
    cleanup()
    target.dispatchEvent(new Event('pointerdown'))
    expect(onTrigger).not.toHaveBeenCalled()
  })

  it('cleanup aman dipanggil dua kali', () => {
    const target = new EventTarget()
    const onTrigger = vi.fn()
    const cleanup = armAutoplay(target, onTrigger)
    cleanup()
    cleanup()
    target.dispatchEvent(new Event('keydown'))
    expect(onTrigger).not.toHaveBeenCalled()
  })
})
