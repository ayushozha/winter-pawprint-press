from playwright.sync_api import expect

def run(p,narrow,snap,out):
    el=p.locator
    click=lambda q: el(q).click()
    def still(key):
        p.evaluate("window.scrollTo(0,0)")
        snap(key)
    expect(el('#tip')).to_contain_text('Try $8')
    still('step1')
    click('#next')
    expect(el('#tip')).to_contain_text('Try $16')
    still('step2')
    el('#pet').fill('Clover')
    el('#link').fill('example.org/clover')
    expect(el('#poster')).to_contain_text('Clover')
    still('step3')
    with p.expect_download() as a:
        click('#save')
    assert 'Clover' in a.value.path().read_text()
    el('#x01').fill('0')
    expect(el('#save')).to_be_disabled()
    click('#reset')
    with p.expect_download() as transfer:
        click('#download')
    assert transfer.value.suggested_filename=='pawprint-press.json'
